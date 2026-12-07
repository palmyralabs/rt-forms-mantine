import { AutocompleteProps } from '@mantine/core';
import { IServerLookupField } from '@palmyralabs/rt-forms';
import { Ref } from 'react';
import { ISmartLookupDefinition } from './smartLookupTypes';
declare function MantineSmartLookup(props: ISmartLookupDefinition & Omit<AutocompleteProps, "defaultValue" | "ref" | "onChange"> & {
    ref?: Ref<IServerLookupField>;
}): import('react').JSX.Element;
export { MantineSmartLookup };
