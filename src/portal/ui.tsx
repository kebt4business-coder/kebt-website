import type { ReactNode } from 'react';

export function Btn(props: {
    children: ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'ghost' | 'white' | 'sm' | 'block';
    disabled?: boolean;
    type?: 'button' | 'submit';
}) {
    const cls = ['kb-btn'];
    if (props.variant === 'primary') cls.push('kb-btnprimary');
    if (props.variant === 'ghost') cls.push('kb-btnghost');
    if (props.variant === 'white') cls.push('kb-btnwhite');
    if (props.variant === 'sm') cls.push('kb-btnsm');
    if (props.variant === 'block') cls.push('kb-btnblock');
    return (
        <button type={props.type || 'button'} className={cls.join(' ')} onClick={props.onClick} disabled={props.disabled}>
            {props.children}
        </button>
    );
}

export function Chip(props: { children: ReactNode; on?: boolean; onClick?: () => void; tone?: 'ok' | 'wait' | 'warn' }) {
    const cls = ['kb-chip'];
    if (props.on) cls.push('on');
    if (props.tone) cls.push('kb-chip-' + props.tone);
    return (
        <button type="button" className={cls.join(' ')} onClick={props.onClick}>
            {props.children}
        </button>
    );
}

export function Tick() {
    return (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M20 6 9 17l-5-5" />
        </svg>
    );
}

export function Chevron() {
    return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m15 18-6-6 6-6" />
        </svg>
    );
}
