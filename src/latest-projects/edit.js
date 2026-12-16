import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	RangeControl,
	SelectControl,
	ToggleControl,
	Spinner,
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import ServerSideRender from '@wordpress/server-side-render';

export default function Edit( { attributes, setAttributes } ) {
	const { postType, count, columns, showExcerpt } = attributes;

	const postTypes = useSelect( ( select ) => {
		const types = select( coreStore ).getPostTypes( { per_page: -1 } );
		return types
			? types
					.filter( ( t ) => t.viewable && t.slug !== 'attachment' )
					.map( ( t ) => ( { label: t.name, value: t.slug } ) )
			: null;
	}, [] );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'gs-blocks' ) }>
					{ postTypes ? (
						<SelectControl
							label={ __( 'Content type', 'gs-blocks' ) }
							value={ postType }
							options={ postTypes }
							onChange={ ( value ) =>
								setAttributes( { postType: value } )
							}
						/>
					) : (
						<Spinner />
					) }
					<RangeControl
						label={ __( 'Number of items', 'gs-blocks' ) }
						value={ count }
						min={ 1 }
						max={ 12 }
						onChange={ ( value ) =>
							setAttributes( { count: value } )
						}
					/>
					<RangeControl
						label={ __( 'Columns', 'gs-blocks' ) }
						value={ columns }
						min={ 1 }
						max={ 4 }
						onChange={ ( value ) =>
							setAttributes( { columns: value } )
						}
					/>
					<ToggleControl
						label={ __( 'Show excerpt', 'gs-blocks' ) }
						checked={ showExcerpt }
						onChange={ ( value ) =>
							setAttributes( { showExcerpt: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<ServerSideRender
					block="gs-blocks/latest-projects"
					attributes={ attributes }
				/>
			</div>
		</>
	);
}
