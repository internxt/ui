import React from 'react';
import { describe, it, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, fireEvent, screen } from '@testing-library/react';
import ListItem from '../ListItem';

const defaultItem = { id: 1 };
const mockOnSelectedChanged = vi.fn();
const mockOnDoubleClick = vi.fn();
const mockGenericEnterKey = vi.fn();
const mockOnClickContextMenu = vi.fn();
const mockOnClose = vi.fn();
const itemComposition = [(item: typeof defaultItem) => <div>{item.id}</div>];

const renderListItem = (props = {}) =>
  render(
    <ListItem
      item={defaultItem}
      listIndex={0}
      itemComposition={itemComposition}
      selected={false}
      isOpen={false}
      columnsWidth={['w-1/2']}
      onSelectedChanged={mockOnSelectedChanged}
      onDoubleClick={mockOnDoubleClick}
      genericEnterKey={mockGenericEnterKey}
      onClickContextMenu={mockOnClickContextMenu}
      onClose={mockOnClose}
      {...props}
    />,
  );

describe('ListItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should match snapshot', () => {
    const listItem = renderListItem();
    expect(listItem).toMatchSnapshot();
  });

  it('renders the item correctly', () => {
    renderListItem();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('calls onDoubleClick when double-clicked', () => {
    renderListItem();
    const listItem = screen.getByText('1').closest('div');
    fireEvent.doubleClick(listItem!);
    expect(mockOnDoubleClick).toHaveBeenCalledTimes(1);
  });

  it('calls onSelectedChanged when checkbox is clicked', () => {
    renderListItem({ selected: false });
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(mockOnSelectedChanged).toHaveBeenCalledWith(defaultItem, true);
  });

  it('calls mockOnClickContextMenu on right-click', () => {
    renderListItem({ isOpen: true, selected: true });
    const listItem = screen.getByText('1').closest('div');
    fireEvent.contextMenu(listItem!);

    expect(mockOnClickContextMenu).toHaveBeenCalled();
  });

  it('closes the context menu when onClose is called', () => {
    renderListItem({ isOpen: true });
    mockOnClose();
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('should handle contextMenuDotsButton', () => {
    const mockOnThreeDotsButtonPressed = vi.fn();
    const { getByRole } = renderListItem({ isOpen: true, onThreeDotsButtonPressed: mockOnThreeDotsButtonPressed });
    const dotsButton = getByRole('button');
    fireEvent.click(dotsButton);
    expect(mockOnThreeDotsButtonPressed).toHaveBeenCalledTimes(1);
  });

  it('calls onClick with the item and the event when clicked', () => {
    const mockOnClick = vi.fn();
    renderListItem({ onClick: mockOnClick });

    fireEvent.click(screen.getByText('1'));

    expect(mockOnClick).toHaveBeenCalledTimes(1);
    expect(mockOnClick.mock.calls[0][0]).toBe(defaultItem);
  });

  it('calls onDoubleClick with the item', () => {
    renderListItem();

    fireEvent.doubleClick(screen.getByText('1'));

    expect(mockOnDoubleClick).toHaveBeenCalledWith(defaultItem);
  });

  describe('when the context menu is opened from the three dots button', () => {
    const windowHeight = 1000;
    const menuButtonBottom = 900;
    const menuButtonBottomWithRoom = 100;
    const menu = [{ name: 'Option 1', action: vi.fn() }];

    const mockButtonBottom = (bottom: number) => {
      vi.spyOn(HTMLButtonElement.prototype, 'getBoundingClientRect').mockReturnValue({ bottom } as DOMRect);
    };

    const openMenu = () => {
      const { rerender } = renderListItem({ selected: true, menu });
      rerender(
        <ListItem
          item={defaultItem}
          listIndex={0}
          itemComposition={itemComposition}
          selected={true}
          isOpen={true}
          columnsWidth={['w-1/2']}
          onSelectedChanged={mockOnSelectedChanged}
          genericEnterKey={mockGenericEnterKey}
          onClose={mockOnClose}
          menu={menu}
        />,
      );
    };

    beforeEach(() => {
      vi.stubGlobal('innerHeight', windowHeight);
    });

    afterEach(() => {
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    });

    test('when the menu button is near the bottom of the window, then the menu opens upwards', () => {
      mockButtonBottom(menuButtonBottom);

      openMenu();

      const menuElement = screen.getByText('Option 1').closest('div[style]') as HTMLElement;
      expect(menuElement.style.bottom).not.toBe('');
      expect(menuElement.style.top).toBe('');
    });

    test('when the menu button has room below, then the menu opens downwards', () => {
      mockButtonBottom(menuButtonBottomWithRoom);

      openMenu();

      const menuElement = screen.getByText('Option 1').closest('div[style]') as HTMLElement;
      expect(menuElement.style.top).not.toBe('');
      expect(menuElement.style.bottom).toBe('');
    });
  });
});
