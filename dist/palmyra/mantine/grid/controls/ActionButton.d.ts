import { IPluginBtnControl } from './types';
import { DataGridPluginOptions } from '@palmyralabs/rt-forms';
import { ButtonProps } from '@mantine/core';
interface ActionButtonProps extends Omit<ButtonProps, 'onClick'>, IPluginBtnControl, Pick<DataGridPluginOptions, 'topic'> {
    label: string;
    name: string;
}
declare const ActionButton: (o: ActionButtonProps) => import('react').JSX.Element;
interface CUDButtonProps extends Omit<ButtonProps, 'onClick'>, IPluginBtnControl, Pick<DataGridPluginOptions, 'topic'> {
    label: string;
}
declare const NewButton: (o: CUDButtonProps) => import('react').JSX.Element;
declare const EditButton: (o: CUDButtonProps) => import('react').JSX.Element;
declare const DeleteButton: (o: CUDButtonProps) => import('react').JSX.Element;
export { ActionButton, NewButton, EditButton, DeleteButton };
