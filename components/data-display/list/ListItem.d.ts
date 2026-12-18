import { MenuItemsType } from '../../navigation/menu/Menu';
interface ListItemProps<T> {
    item: T;
    listIndex: number;
    itemComposition: Array<(props: T) => JSX.Element>;
    selected: boolean;
    isOpen: boolean;
    columnsWidth: Array<string>;
    onClose: () => void;
    onSelectedChanged: (item: T, value: boolean) => void;
    onDoubleClick?: (item: T) => void;
    onClick?: (item: T, e: React.MouseEvent<HTMLDivElement>) => void;
    onClickContextMenu?: (item: T, e: React.MouseEvent<HTMLDivElement>) => void;
    onThreeDotsButtonPressed?: (item: T, e: React.MouseEvent<HTMLButtonElement>) => void;
    menu?: MenuItemsType<T>;
    disableItemCompositionStyles?: boolean;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    genericEnterKey: () => void;
}
declare const ListItem: <T>({ item, listIndex, itemComposition, selected, isOpen, columnsWidth, onClose, onSelectedChanged, onDoubleClick, onClick, onClickContextMenu, onThreeDotsButtonPressed, disableItemCompositionStyles, menu, onMouseEnter, onMouseLeave, genericEnterKey, }: ListItemProps<T>) => JSX.Element;
declare const _default: typeof ListItem;
export default _default;
