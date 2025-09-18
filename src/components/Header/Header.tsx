import { useContext } from "react";
import { StatsCard } from "../StatsCard/StatsCard";
import styles from "./styles.module.scss";
import { TasksContext } from "../../Context/TasksContext";

export const Header: React.FC = () => {
  const { tasks } = useContext(TasksContext);

  const totalTasks = tasks.length;
  const totalPending = tasks.reduce((total, task) => {
    if (!task.done) return total + 1;

    return total;
  }, 0);

  const totalDone = totalTasks - totalPending;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div>
          <h1>MyTodo</h1>

          <span>Bem-vindo, Elias!</span>
        </div>

        <div>
          <StatsCard title="Total de Tarefas" valeu={totalTasks} />
          <StatsCard title="Tarefas Pendentes" valeu={totalPending} />
          <StatsCard title="Tarefas Concluídas" valeu={totalDone} />
        </div>
      </div>
    </header>
  );
};
