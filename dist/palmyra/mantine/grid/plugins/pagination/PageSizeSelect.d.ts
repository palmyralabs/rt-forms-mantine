interface PageSizeSelectProps {
    value: number;
    options: number[];
    disabled?: boolean;
    onChange: (value: string | null) => void;
}
declare function PageSizeSelect(props: PageSizeSelectProps): import('react').JSX.Element;
export { PageSizeSelect };
