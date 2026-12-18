type KeyMap = {
    [key: string]: () => void | boolean;
};
declare const useHotkeys: (keyMap: KeyMap, dependencies?: unknown[]) => void;
export default useHotkeys;
