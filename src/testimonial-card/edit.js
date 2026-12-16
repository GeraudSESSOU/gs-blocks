import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import { Button } from '@wordpress/components';

export default function Edit( { attributes, setAttributes } ) {
	const { quote, author, role, imageId, imageUrl, imageAlt } = attributes;

	return (
		<figure { ...useBlockProps( { className: 'gs-testimonial' } ) }>
			<RichText
				tagName="blockquote"
				className="gs-testimonial__quote"
				value={ quote }
				onChange={ ( value ) => setAttributes( { quote: value } ) }
				placeholder={ __( 'Write the testimonial…', 'gs-blocks' ) }
			/>
			<figcaption className="gs-testimonial__meta">
				<MediaUploadCheck>
					<MediaUpload
						onSelect={ ( media ) =>
							setAttributes( {
								imageId: media.id,
								imageUrl: media.url,
								imageAlt: media.alt || '',
							} )
						}
						allowedTypes={ [ 'image' ] }
						value={ imageId }
						render={ ( { open } ) =>
							imageUrl ? (
								<img
									className="gs-testimonial__photo"
									src={ imageUrl }
									alt={ imageAlt }
									onClick={ open }
									role="presentation"
								/>
							) : (
								<Button variant="secondary" onClick={ open }>
									{ __( 'Add photo', 'gs-blocks' ) }
								</Button>
							)
						}
					/>
				</MediaUploadCheck>
				<div className="gs-testimonial__who">
					<RichText
						tagName="strong"
						className="gs-testimonial__author"
						value={ author }
						onChange={ ( value ) =>
							setAttributes( { author: value } )
						}
						placeholder={ __( 'Name', 'gs-blocks' ) }
					/>
					<RichText
						tagName="span"
						className="gs-testimonial__role"
						value={ role }
						onChange={ ( value ) =>
							setAttributes( { role: value } )
						}
						placeholder={ __( 'Role, company', 'gs-blocks' ) }
					/>
				</div>
			</figcaption>
		</figure>
	);
}
