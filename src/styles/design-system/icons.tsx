// src/design-system/icons.tsx
import {
    ArrowRight,
    Award,
    Calendar,
    DollarSign,
    Globe,
    Languages,
    MapPin,
    Search,
    Shield,
    Star,
    Users,
} from 'lucide-react';
import type { ComponentProps } from 'react';

export type IconName =
    | 'star'
    | 'users'
    | 'globe'
    | 'shield'
    | 'arrow-right'
    | 'calendar'
    | 'map-pin'
    | 'dollar'
    | 'award'
    | 'languages'
    | 'search';

const iconMap: Record<IconName, React.ComponentType<ComponentProps<'svg'>>> = {
    star: Star,
    users: Users,
    globe: Globe,
    shield: Shield,
    'arrow-right': ArrowRight,
    calendar: Calendar,
    'map-pin': MapPin,
    dollar: DollarSign,
    award: Award,
    languages: Languages,
    search: Search,
};

export interface IconProps extends ComponentProps<'svg'> {
    name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
    const Component = iconMap[name];
    return <Component {...props} />;
}
