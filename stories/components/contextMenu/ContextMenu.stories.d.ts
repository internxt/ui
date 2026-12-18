import { Meta, StoryObj } from '@storybook/react-vite';
declare const ContextMenuWithNotifications: () => import('../../../../node_modules/react').JSX.Element;
declare const meta: Meta<typeof ContextMenuWithNotifications>;
export default meta;
type Story = StoryObj<typeof meta>;
export declare const DefaultContextMenu: Story;
