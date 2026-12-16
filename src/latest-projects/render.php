<?php
/**
 * Server-side render for gs-blocks/latest-projects.
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Inner content (unused).
 * @var WP_Block $block      Block instance.
 */

defined( 'ABSPATH' ) || exit;

$post_type = sanitize_key( $attributes['postType'] ?? 'post' );
if ( ! post_type_exists( $post_type ) ) {
	$post_type = 'post';
}

$count        = max( 1, min( 12, (int) ( $attributes['count'] ?? 3 ) ) );
$columns      = max( 1, min( 4, (int) ( $attributes['columns'] ?? 3 ) ) );
$show_excerpt = ! empty( $attributes['showExcerpt'] );

$query = new WP_Query(
	array(
		'post_type'           => $post_type,
		'posts_per_page'      => $count,
		'post_status'         => 'publish',
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
	)
);

if ( ! $query->have_posts() ) {
	printf(
		'<p %s>%s</p>',
		get_block_wrapper_attributes(),
		esc_html__( 'Nothing to display yet.', 'gs-blocks' )
	);
	return;
}
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'gs-projects columns-' . $columns ) ); ?>>
	<?php
	while ( $query->have_posts() ) :
		$query->the_post();
		?>
		<article class="gs-projects__item">
			<?php if ( has_post_thumbnail() ) : ?>
				<a class="gs-projects__thumb" href="<?php the_permalink(); ?>">
					<?php the_post_thumbnail( 'medium_large' ); ?>
				</a>
			<?php endif; ?>
			<h3 class="gs-projects__title">
				<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
			</h3>
			<?php if ( $show_excerpt ) : ?>
				<p class="gs-projects__excerpt"><?php echo esc_html( get_the_excerpt() ); ?></p>
			<?php endif; ?>
		</article>
		<?php
	endwhile;
	wp_reset_postdata();
	?>
</div>
