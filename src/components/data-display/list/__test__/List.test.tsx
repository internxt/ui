import React from 'react';
import { render, fireEvent, waitFor, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, test, vi } from 'vitest';
import { List } from '../';
import { HeaderProps } from '../ListHeader';

const mockOnClick = vi.fn();
const mockOnDoubleClick = vi.fn();
const mockOnSelectedItemsChanged = vi.fn();
const mockOnNextPage = vi.fn();
const mockOnOrderByChanged = vi.fn();
const mockOnEnterPressed = vi.fn();
const mockKeyBoardShortcutActions = { onRKeyPressed: vi.fn(), onBackspaceKeyPressed: vi.fn() };

type Item = {
  id: string;
  name: string;
  age: number;
};

const header: HeaderProps<Item, keyof Item>[] = [
  { label: 'Name', width: '100px', name: 'name', orderable: true, defaultDirection: 'ASC' },
  { label: 'Age', width: '50px', name: 'age', orderable: true, defaultDirection: 'ASC' },
];

const items = [
  { id: 1, name: 'Item 1', age: 25 },
  { id: 2, name: 'Item 2', age: 30 },
];

const selectedItems = [{ id: 1, name: 'Item 1', age: 25 }];
const itemComposition = [(props: { name: string }) => <div>{props.name}</div>];

const emptyState = <div>No items to display</div>;

const menu = [
  { name: 'Option 1', action: () => {} },
  { name: 'Option 2', action: () => {} },
];

const defaultProps = {
  header,
  items,
  itemComposition,
  selectedItems,
  emptyState,
  menu,
  onSelectedItemsChanged: mockOnSelectedItemsChanged,
  onClick: mockOnClick,
  onDoubleClick: mockOnDoubleClick,
  onNextPage: mockOnNextPage,
  onOrderByChanged: mockOnOrderByChanged,
  onEnterPressed: mockOnEnterPressed,
  keyBoardShortcutActions: mockKeyBoardShortcutActions,
};

const selectedAllItemsMock = [
  {
    props: {
      age: 30,
      id: 2,
      name: 'Item 2',
    },
    value: true,
  },
];

const unSelectedAllItemsMock = [
  {
    props: {
      age: 25,
      id: 1,
      name: 'Item 1',
    },
    value: false,
  },
  {
    props: {
      age: 30,
      id: 2,
      name: 'Item 2',
    },
    value: false,
  },
];

const renderList = (props = {}) => render(<List {...defaultProps} {...props} />);
beforeAll(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (global as any).IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('List component', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should match snapshot', () => {
    const list = renderList();
    expect(list).toMatchSnapshot();
  });

  it('renders the list header correctly', () => {
    const { getByText } = renderList();

    expect(getByText('Name')).toBeInTheDocument();
    expect(getByText('Age')).toBeInTheDocument();
  });

  it('renders items in the list', () => {
    const { getByText } = renderList();

    expect(getByText('Item 1')).toBeInTheDocument();
    expect(getByText('Item 2')).toBeInTheDocument();
  });

  it('calls onDoubleClick when an item is double clicked', () => {
    const { getByText } = renderList();

    const item = getByText('Item 1');
    fireEvent.doubleClick(item);

    expect(mockOnDoubleClick).toHaveBeenCalledWith(items[0]);
  });

  it('calls onSelectedItemsChanged when an item is selected', () => {
    const { getAllByRole } = renderList();

    const checkbox = getAllByRole('checkbox');
    fireEvent.click(checkbox[1]);

    expect(mockOnSelectedItemsChanged).toHaveBeenCalled();
  });

  it('calls onNextPage when intersection is detected and hasMoreItems is true', async () => {
    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn(function (callback) {
        return {
          observe: () => {
            callback([{ isIntersecting: true }]);
          },
          unobserve: vi.fn(),
          disconnect: vi.fn(),
        };
      }),
    );

    renderList({ hasMoreItems: true });

    await waitFor(() => {
      expect(mockOnNextPage).toHaveBeenCalled();
    });
  });

  it('not to be called onNextPage when intersection is detected and hasMoreItems is false', async () => {
    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn(function (callback) {
        return {
          observe: () => {
            callback([{ isIntersecting: true }]);
          },
          unobserve: vi.fn(),
          disconnect: vi.fn(),
        };
      }),
    );

    renderList({ hasMoreItems: false });

    await waitFor(() => {
      expect(mockOnNextPage).not.toHaveBeenCalled();
    });
  });

  it('renders empty state when there are no items and no more items to load', () => {
    const { getByText } = renderList({ items: [], hasMoreItems: false });

    const emptyState = getByText('No items to display');
    expect(emptyState).toBeInTheDocument();
  });

  it('calls onOrderByChanged when a sortable column header is clicked', () => {
    const { getByText } = renderList();

    const nameHeader = getByText('Name');
    fireEvent.click(nameHeader);

    expect(mockOnOrderByChanged).toHaveBeenCalled();
  });

  it('calls onOrderByChanged when a sortable column header is clicked and was selected previously', () => {
    const { getByText } = renderList({ orderBy: { field: 'name', name: 'name', direction: 'ASC' } });

    const nameHeader = getByText('Name');
    fireEvent.click(nameHeader);

    expect(mockOnOrderByChanged).toHaveBeenCalled();
  });

  it('selects all items when select all checkbox is clicked', () => {
    const { getAllByRole } = renderList();

    const selectAllCheckbox = getAllByRole('checkbox');
    fireEvent.click(selectAllCheckbox[0]);

    expect(mockOnSelectedItemsChanged).toBeCalledWith(selectedAllItemsMock);
  });

  it('unselects all items when unselect all is clicked', () => {
    const { getAllByRole } = renderList({ selectedItems: items });

    const selectAllCheckbox = getAllByRole('checkbox');
    fireEvent.click(selectAllCheckbox[0]);

    expect(mockOnSelectedItemsChanged).toBeCalledWith(unSelectedAllItemsMock);
  });

  it('unselects all items when clicked outside the list', () => {
    const { container } = renderList({ selectedItems: items });

    const outsideListElement = container.getElementsByClassName('h-full w-full py-6')[0];
    expect(outsideListElement).toBeInTheDocument();

    fireEvent.click(outsideListElement);

    expect(mockOnSelectedItemsChanged).toBeCalledWith(unSelectedAllItemsMock);
  });

  it('handles keyboard shortcuts for select all (Ctrl+A)', () => {
    const { container } = renderList({ disableKeyboardShortcuts: false });

    fireEvent.keyDown(container, { key: 'a', ctrlKey: true });

    expect(mockOnSelectedItemsChanged).toBeCalledWith(selectedAllItemsMock);
  });

  it('does not trigger select all if keyboard shortcuts are disabled', () => {
    const { container } = renderList({ disableKeyboardShortcuts: true });

    fireEvent.keyDown(container, { key: 'a', ctrlKey: true });

    expect(mockOnSelectedItemsChanged).not.toHaveBeenCalled();
  });

  it('handles keyboard shortcuts for select all (Meta+A)', () => {
    const { container } = renderList({ disableKeyboardShortcuts: false });

    fireEvent.keyDown(container, { key: 'a', metaKey: true });

    expect(mockOnSelectedItemsChanged).toBeCalledWith(selectedAllItemsMock);
  });

  it('handles keyboard shortcuts for unselect all (escape key)', () => {
    const { container } = renderList({ disableKeyboardShortcuts: false });

    fireEvent.keyDown(container, { key: 'esc', code: 'esc' });

    expect(mockOnSelectedItemsChanged).toHaveBeenCalled();
  });

  it('handles keyboard shortcuts for R key', () => {
    const { container } = renderList({ disableKeyboardShortcuts: false });

    fireEvent.keyDown(container, { key: 'r', code: 'r' });

    expect(mockKeyBoardShortcutActions.onRKeyPressed).toHaveBeenCalled();
  });

  it('handles keyboard shortcuts for bakspace', () => {
    const { container } = renderList({ disableKeyboardShortcuts: false });

    fireEvent.keyDown(container, { key: 'Backspace', code: 'Backspace' });

    expect(mockKeyBoardShortcutActions.onBackspaceKeyPressed).toHaveBeenCalled();
  });

  it('handles keyboard shortcuts for delete', () => {
    const { container } = renderList({ disableKeyboardShortcuts: false });

    fireEvent.keyDown(container, { key: 'delete', code: 'delete' });

    expect(mockKeyBoardShortcutActions.onBackspaceKeyPressed).toHaveBeenCalled();
  });

  it('click outside contextMenu should prevent default and call unselectAllItems', () => {
    const { getByTestId } = renderList();

    const element = getByTestId('outside-click-element');

    const contextMenuEvent = new MouseEvent('contextmenu', { bubbles: true });
    const preventDefaultSpy = vi.spyOn(contextMenuEvent, 'preventDefault');

    fireEvent(element, contextMenuEvent);

    expect(preventDefaultSpy).toHaveBeenCalled();
    expect(mockOnSelectedItemsChanged).toHaveBeenCalled();
  });

  it('should toggle selection when Ctrl or Meta key is pressed', () => {
    const { getByText } = renderList();

    const itemElement = getByText('Item 2');
    fireEvent.click(itemElement, { ctrlKey: true });

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([{ props: items[1], value: true }]);
  });

  it('should call onClick if item is not selected and no Ctrl/Meta key is pressed', () => {
    const { getByText } = renderList();

    const itemElement = getByText('Item 2');
    fireEvent.click(itemElement);

    expect(mockOnClick).toHaveBeenCalledWith(items[1]);
  });

  it('should change selection if item is not selected when right button clicked', () => {
    const { getByText } = renderList();
    const itemElement = getByText('Item 2');

    fireEvent.contextMenu(itemElement);

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([
      { props: items[0], value: false },
      { props: items[1], value: true },
    ]);
  });

  it('should change selection if item is not selected when three dots button clicked', () => {
    const { getAllByRole } = renderList();
    const dotsButton = getAllByRole('button');

    fireEvent.click(dotsButton[3]);

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([
      { props: items[0], value: false },
      { props: items[1], value: true },
    ]);
  });

  it('does not re-render memoized rows when only onMouseEnter/onMouseLeave identities change, and calls the latest handler', () => {
    const renderSpy = vi.fn((props: { name: string }) => <div>{props.name}</div>);
    const stableComposition = [renderSpy];
    const firstEnter = vi.fn();
    const secondEnter = vi.fn();
    const secondLeave = vi.fn();

    const { rerender, getByText } = render(
      <List {...defaultProps} itemComposition={stableComposition} onMouseEnter={() => firstEnter()} />,
    );
    const callsAfterFirstRender = renderSpy.mock.calls.length;

    rerender(
      <List
        {...defaultProps}
        itemComposition={stableComposition}
        onMouseEnter={() => secondEnter()}
        onMouseLeave={() => secondLeave()}
      />,
    );

    expect(renderSpy.mock.calls.length).toBe(callsAfterFirstRender);

    const row = getByText('Item 1');
    fireEvent.mouseEnter(row);
    fireEvent.mouseLeave(row);
    expect(firstEnter).not.toHaveBeenCalled();
    expect(secondEnter).toHaveBeenCalled();
    expect(secondLeave).toHaveBeenCalled();
  });

  it('closes the open context menu when Delete is pressed', () => {
    const { container, getByText, queryByText } = renderList({ selectedItems: [items[1]] });

    fireEvent.contextMenu(getByText('Item 2'));
    expect(queryByText('Option 1')).not.toBeNull();

    fireEvent.keyDown(container, { key: 'Delete', code: 'Delete' });

    expect(queryByText('Option 1')).toBeNull();
  });

  it('opens and closes the context menu with the three dots button for an item with id 0', () => {
    const zeroItems = [
      { id: 0, name: 'Zero', age: 1 },
      { id: 1, name: 'One', age: 2 },
    ];
    const { getAllByRole, queryByText, getAllByText } = renderList({ items: zeroItems, selectedItems: [zeroItems[0]] });
    const dotsButtons = getAllByRole('button').slice(-zeroItems.length);

    fireEvent.click(dotsButtons[0]);
    expect(getAllByText('Option 1')).toHaveLength(1);

    fireEvent.click(dotsButtons[0]);
    expect(queryByText('Option 1')).toBeNull();
  });

  it('does not prevent default nor call onEnterPressed when Enter is pressed on a focused button', () => {
    const { getAllByRole } = renderList();
    const button = getAllByRole('button').slice(-items.length)[0];
    button.focus();

    const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    window.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
    expect(mockOnEnterPressed).not.toHaveBeenCalled();
  });

  it('should excute generic enter key if item is selected', () => {
    const { container } = renderList();

    fireEvent.keyDown(container, { key: 'Enter', code: 'Enter' });

    expect(mockOnEnterPressed).toHaveBeenCalledWith(items[0]);
  });
});

describe('List component with another modal dialog open', () => {
  afterEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  const openModalOutsideList = () => {
    const dialog = document.createElement('div');
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    document.body.appendChild(dialog);
  };

  it('does not run list shortcuts nor prevent default when a modal that does not contain the list is open', () => {
    renderList();
    openModalOutsideList();

    ['Enter', 'Backspace', 'Delete', 'r'].forEach((key) => {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      window.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
    });
    expect(mockOnEnterPressed).not.toHaveBeenCalled();
    expect(mockKeyBoardShortcutActions.onBackspaceKeyPressed).not.toHaveBeenCalled();
    expect(mockKeyBoardShortcutActions.onRKeyPressed).not.toHaveBeenCalled();
  });

  it('keeps list shortcuts working when the list is rendered inside the open modal', () => {
    render(
      <div role="dialog" aria-modal="true">
        <List {...defaultProps} />
      </div>,
    );

    fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.keyDown(window, { key: 'Backspace' });

    expect(mockOnEnterPressed).toHaveBeenCalledWith(items[0]);
    expect(mockKeyBoardShortcutActions.onBackspaceKeyPressed).toHaveBeenCalled();
  });

  it('does not run list shortcuts nor prevent default when the list is in a modal covered by another modal', () => {
    render(
      <>
        <div role="dialog" aria-modal="true">
          <List {...defaultProps} />
        </div>
        <div role="dialog" aria-modal="true" />
      </>,
    );

    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    const backspaceEvent = new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true });
    window.dispatchEvent(enterEvent);
    window.dispatchEvent(backspaceEvent);

    expect(enterEvent.defaultPrevented).toBe(false);
    expect(backspaceEvent.defaultPrevented).toBe(false);
    expect(mockOnEnterPressed).not.toHaveBeenCalled();
    expect(mockKeyBoardShortcutActions.onBackspaceKeyPressed).not.toHaveBeenCalled();
  });

  it('keeps list shortcuts working when the list is in the top modal and another modal is open below', () => {
    render(
      <>
        <div role="dialog" aria-modal="true" />
        <div role="dialog" aria-modal="true">
          <List {...defaultProps} />
        </div>
      </>,
    );

    fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.keyDown(window, { key: 'Backspace' });

    expect(mockOnEnterPressed).toHaveBeenCalledTimes(1);
    expect(mockOnEnterPressed).toHaveBeenCalledWith(items[0]);
    expect(mockKeyBoardShortcutActions.onBackspaceKeyPressed).toHaveBeenCalled();
  });
});

describe('List component with getItemId', () => {
  type UuidItem = { uuid: string; name: string; age: number };

  const uuidHeader: HeaderProps<UuidItem, keyof UuidItem>[] = [
    { label: 'Name', width: '100px', name: 'name', orderable: true, defaultDirection: 'ASC' },
  ];
  const uuidItems: UuidItem[] = [
    { uuid: 'uuid-1', name: 'File 1', age: 25 },
    { uuid: 'uuid-2', name: 'File 2', age: 30 },
    { uuid: 'uuid-3', name: 'File 3', age: 35 },
  ];

  const renderUuidList = (selected: UuidItem[]) =>
    render(
      <List<UuidItem, keyof UuidItem>
        header={uuidHeader}
        items={uuidItems}
        selectedItems={selected}
        itemComposition={[(props) => <div>{props.name}</div>]}
        menu={menu}
        onSelectedItemsChanged={mockOnSelectedItemsChanged}
        getItemId={(item) => item.uuid}
      />,
    );

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should select all not selected items by uuid when ids are missing', () => {
    const { container } = renderUuidList([uuidItems[0]]);

    fireEvent.keyDown(container, { key: 'a', ctrlKey: true });

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([
      { props: uuidItems[1], value: true },
      { props: uuidItems[2], value: true },
    ]);
  });

  it('should toggle selection by uuid when Ctrl key is pressed', () => {
    const { getByText } = renderUuidList([uuidItems[0]]);

    fireEvent.click(getByText('File 2'), { ctrlKey: true });

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([{ props: uuidItems[1], value: true }]);
  });

  it('should open context menu only for the right clicked item', () => {
    const { getByText, getAllByText } = renderUuidList([uuidItems[1]]);

    fireEvent.contextMenu(getByText('File 2'));

    expect(mockOnSelectedItemsChanged).not.toHaveBeenCalled();
    expect(getAllByText('Option 1')).toHaveLength(1);
  });

  it('should toggle context menu of the item when three dots button is clicked twice', () => {
    const { getAllByRole, getAllByText, queryByText } = renderUuidList([uuidItems[1]]);
    const dotsButtons = getAllByRole('button').slice(-uuidItems.length);

    fireEvent.click(dotsButtons[1]);
    expect(getAllByText('Option 1')).toHaveLength(1);

    fireEvent.click(dotsButtons[1]);
    expect(queryByText('Option 1')).toBeNull();
  });
});

describe('List component with default item id', () => {
  type StringIdItem = { id: string; name: string };

  const stringIdHeader: HeaderProps<StringIdItem, keyof StringIdItem>[] = [
    { label: 'Name', width: '100px', name: 'name', orderable: true, defaultDirection: 'ASC' },
  ];
  const stringIdItems: StringIdItem[] = [
    { id: 'id-1', name: 'File 1' },
    { id: 'id-2', name: 'File 2' },
  ];

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should use item id as default identity when getItemId is not provided', () => {
    const { container } = render(
      <List<StringIdItem, keyof StringIdItem>
        header={stringIdHeader}
        items={stringIdItems}
        selectedItems={[stringIdItems[0]]}
        itemComposition={[(props) => <div>{props.name}</div>]}
        menu={menu}
        onSelectedItemsChanged={mockOnSelectedItemsChanged}
      />,
    );

    fireEvent.keyDown(container, { key: 'a', ctrlKey: true });

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([{ props: stringIdItems[1], value: true }]);
  });
});

describe('List component keyboard and selection behavior', () => {
  type Row = { id: number; name: string };

  const rows: Row[] = [
    { id: 1, name: 'Row 1' },
    { id: 2, name: 'Row 2' },
    { id: 3, name: 'Row 3' },
  ];
  const rowHeader: HeaderProps<Row, keyof Row>[] = [{ label: 'Name', width: 'w-1/2', name: 'name', orderable: false }];

  const renderRows = (selected: Row[], extraProps = {}) => {
    const props = {
      header: rowHeader,
      items: rows,
      itemComposition: [(row: Row) => <div>{row.name}</div>],
      onSelectedItemsChanged: mockOnSelectedItemsChanged,
      onEnterPressed: mockOnEnterPressed,
      ...extraProps,
    };
    const view = render(<List<Row, keyof Row> {...props} selectedItems={selected} />);
    const rerenderWith = (nextSelected: Row[]) =>
      view.rerender(<List<Row, keyof Row> {...props} selectedItems={nextSelected} />);
    return { ...view, rerenderWith };
  };

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('when Enter is pressed with one selected item, then onEnterPressed is called once with it', () => {
    renderRows([rows[0]]);

    fireEvent.keyDown(window, { key: 'Enter' });

    expect(mockOnEnterPressed).toHaveBeenCalledTimes(1);
    expect(mockOnEnterPressed).toHaveBeenCalledWith(rows[0]);
  });

  test('when Enter is pressed with keyboard shortcuts disabled, then onEnterPressed is not called', () => {
    renderRows([rows[0]], { disableKeyboardShortcuts: true });

    fireEvent.keyDown(window, { key: 'Enter' });

    expect(mockOnEnterPressed).not.toHaveBeenCalled();
  });

  test('when Enter is pressed while a button outside the list has focus, then onEnterPressed is not called', () => {
    render(<button>Outside</button>);
    renderRows([rows[0]]);
    const button = screen.getByText('Outside');
    button.focus();

    fireEvent.keyDown(window, { key: 'Enter' });

    expect(document.activeElement).toBe(button);
    expect(mockOnEnterPressed).not.toHaveBeenCalled();
  });

  test('when the selection changes after mount and Enter is pressed, then onEnterPressed receives the current selection', () => {
    const { rerenderWith } = renderRows([rows[0]]);

    rerenderWith([rows[2]]);
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(mockOnEnterPressed).toHaveBeenCalledTimes(1);
    expect(mockOnEnterPressed).toHaveBeenCalledWith(rows[2]);
  });

  test('when Enter is pressed with several items selected, then onEnterPressed is not called', () => {
    renderRows([rows[0], rows[1]]);

    fireEvent.keyDown(window, { key: 'Enter' });

    expect(mockOnEnterPressed).not.toHaveBeenCalled();
  });

  test('when Enter picks a context menu option, then the option runs and onEnterPressed is not called', () => {
    const optionAction = vi.fn();
    const { getByText } = renderRows([rows[1]], { menu: [{ name: 'Option 1', action: optionAction }] });

    fireEvent.contextMenu(getByText('Row 2'));
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(optionAction).toHaveBeenCalledWith(rows[1]);
    expect(mockOnEnterPressed).not.toHaveBeenCalled();
  });

  test('when r is pressed with a context menu open, then the menu closes', () => {
    const { getByText, queryByText } = renderRows([rows[1]], { menu: [{ name: 'Option 1', action: vi.fn() }] });

    fireEvent.contextMenu(getByText('Row 2'));
    expect(queryByText('Option 1')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'r' });

    expect(queryByText('Option 1')).toBeNull();
  });

  test('when select all is triggered with some items selected, then only the unselected items are selected', () => {
    renderRows([rows[1]]);

    fireEvent.keyDown(window, { key: 'a', ctrlKey: true });

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([
      { props: rows[0], value: true },
      { props: rows[2], value: true },
    ]);
  });

  test('when a selected item is ctrl-clicked, then it is unselected', () => {
    const { getByText } = renderRows([rows[1]]);

    fireEvent.click(getByText('Row 2'), { ctrlKey: true });

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([{ props: rows[1], value: false }]);
  });

  test('when an unselected item is clicked, then onClick receives that item', () => {
    const { getByText } = renderRows([rows[1]], { onClick: mockOnClick });

    fireEvent.click(getByText('Row 3'));

    expect(mockOnClick).toHaveBeenCalledWith(rows[2]);
  });

  test('when an already selected item is clicked, then onClick is not called', () => {
    const { getByText } = renderRows([rows[1]], { onClick: mockOnClick });

    fireEvent.click(getByText('Row 2'));

    expect(mockOnClick).not.toHaveBeenCalled();
  });

  test('when the three dots button of another item is clicked, then the selection moves to it', () => {
    const { getAllByRole } = renderRows([rows[0]], { menu: [{ name: 'Option 1', action: vi.fn() }] });
    const dotsButtons = getAllByRole('button').slice(-rows.length);

    fireEvent.click(dotsButtons[2]);

    expect(mockOnSelectedItemsChanged).toHaveBeenCalledWith([
      { props: rows[0], value: false },
      { props: rows[2], value: true },
    ]);
  });
});
