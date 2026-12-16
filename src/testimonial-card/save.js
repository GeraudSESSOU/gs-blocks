import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { quote, author, role, imageUrl, imageAlt } = attributes;

	return (
		<figure { ...useBlockProps.save( { className: 'gs-testimonial' } ) }>
			<RichText.Content
				tagName="blockquote"
				className="gs-testimonial__quote"
				value={ quote }
			/>
			<figcaption className="gs-testimonial__meta">
				{ imageUrl && (
					<img
						className="gs-testimonial__photo"
						src={ imageUrl }
						alt={ imageAlt }
					/>
				) }
				<div className="gs-testimonial__who">
					<RichText.Content
						tagName="strong"
						className="gs-testimonial__author"
						value={ author }
					/>
					<RichText.Content
						tagName="span"
						className="gs-testimonial__role"
						value={ role }
					/>
				</div>
			</figcaption>
		</figure>
	);
}
