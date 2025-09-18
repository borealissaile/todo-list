import styles from "./styles.module.scss";

interface StatsCardProps {
    title: string;
    valeu: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, valeu }) => {
    return (
        <article className={styles.stats_card}>
            <h2>{title}</h2>
            <span>{valeu}</span>
        </article>
    )
}