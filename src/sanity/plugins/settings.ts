import { definePlugin, type DocumentDefinition } from 'sanity';
import { type DefaultDocumentNodeResolver, type StructureResolver } from 'sanity/structure';

import { PostPreview } from '@/sanity/components/post-preview';

export const singletonPlugin = definePlugin((types: string[]) => {
  return {
    name: 'singletonPlugin',
    document: {
      newDocumentOptions: (prev, { creationContext }) => {
        if (creationContext.type === 'global') {
          return prev.filter((templateItem) => !types.includes(templateItem.templateId));
        }

        return prev;
      },
      actions: (prev, { schemaType }) => {
        if (types.includes(schemaType)) {
          return prev.filter(({ action }) => action !== 'duplicate');
        }

        return prev;
      }
    }
  };
});

export const pageStructure = (typeDefArray: DocumentDefinition[]): StructureResolver => {
  return (S) => {
    const singletonItems = typeDefArray.map((typeDef) => {
      return S.listItem()
        .title(typeDef.title!)
        .icon(typeDef.icon)
        .child(S.editor().id(typeDef.name).schemaType(typeDef.name).documentId(typeDef.name));
    });

    const defaultListItems = S.documentTypeListItems().filter(
      (listItem) => !typeDefArray.find((singleton) => singleton.name === listItem.getId())
    );

    return S.list()
      .title('Content')
      .items([...singletonItems, S.divider(), ...defaultListItems]);
  };
};

/** Posts get a Preview tab next to the editor. Everything else keeps the plain editor. */
export const defaultDocumentNode: DefaultDocumentNodeResolver = (S, { schemaType }) =>
  schemaType === 'post'
    ? S.document().views([
        S.view.form().title('Write'),
        S.view.component(PostPreview).id('preview').title('Preview')
      ])
    : S.document();
