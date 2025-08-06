import { icons } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';

interface IconProps {
    name: keyof typeof icons;
    color?: string;
    size?: number;
    className?: string;
}

const Icon = ({ name, color = 'black', size = 24, className }: IconProps) => {
    const LucideIcon = icons[name] as LucideIcon;

    return <LucideIcon color={color} size={size} className={className}/>;
};

export default Icon;
