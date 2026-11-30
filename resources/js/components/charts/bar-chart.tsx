import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

type BarChartCardProps = {
    data: Array<Record<string, unknown>>;
    xKey: string;
    yKey: string;
    className?: string;
};

export default function BarChartCard({
    data,
    xKey,
    yKey,
    className,
}: BarChartCardProps) {
    return (
        <div className={className ?? 'h-80 w-full'}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey={xKey} />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey={yKey} fill="var(--color-primary)" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
