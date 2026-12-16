<?php
/**
 * Plugin Name:       GS Blocks
 * Description:       Two custom Gutenberg blocks: Testimonial Card (static) and Latest Projects (dynamic).
 * Version:           0.1.0
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            Géraud SESSOU
 * License:           GPL-2.0-or-later
 * Text Domain:       gs-blocks
 */

defined( 'ABSPATH' ) || exit;

function gs_blocks_register_blocks() {
	register_block_type( __DIR__ . '/build/testimonial-card' );
	register_block_type( __DIR__ . '/build/latest-projects' );
}
add_action( 'init', 'gs_blocks_register_blocks' );
