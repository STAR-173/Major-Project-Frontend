/* eslint-disable @typescript-eslint/no-explicit-any */
interface JsonProps {
    data: any;
    level?: number;
}

export default function RawJsonViewer({ data, level = 0 }: JsonProps) {
    if (typeof data === 'object' && data !== null) {
        const isArray = Array.isArray(data);
        const keys = Object.keys(data);

        return (
            <div style={{ marginLeft: level * 12 }} className="font-mono text-xs">
                <span className="text-[var(--terminal-bracket)]">{isArray ? '[' : '{'}</span>
                {keys.map((key, i) => (
                    <div key={key} className="my-0.5">
                        <span className="text-[var(--terminal-keyword)] ml-2">&quot;{key}&quot;</span>:
                        <RawJsonViewer data={data[key]} level={level + 1} />
                        {i < keys.length - 1 && <span className="text-[var(--terminal-text-muted)]">,</span>}
                    </div>
                ))}
                <span className="text-[var(--terminal-bracket)]">{isArray ? ']' : '}'}</span>
            </div>
        );
    }

    // Primitive Rendering
    let color = "text-[var(--terminal-text)]";
    let display = String(data);

    if (typeof data === 'string') {
        color = "text-[var(--terminal-string)]";
        display = `"${data}"`;
    } else if (typeof data === 'number') {
        color = "text-[var(--terminal-number)]";
    } else if (typeof data === 'boolean') {
        color = "text-[var(--terminal-boolean)]";
    }

    return <span className={`${color} ml-2 break-all`}>{display}</span>;
}
