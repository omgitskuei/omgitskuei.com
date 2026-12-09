'use client'

import styles from "./page.module.css";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

interface Task {
    done: boolean;
    id: number;
    taskListId: number;
    text: string;
}

interface TaskList {
    id: number;
    name: string;
}

const testDataLists: TaskList[] = [
    { id: 0, name: "Default list" },
    { id: 1, name: "Shopping list" },
    { id: 2, name: "Chore list" },
    { id: 3, name: "Movies" },
];

const testDataTasks: Task[] = [
    { done: false, id: 0, taskListId: 0, text: "Test this webapp" },
    { done: false, id: 1, taskListId: 1, text: "Milk" },
    { done: false, id: 2, taskListId: 1, text: "Eggs" },
    { done: false, id: 3, taskListId: 2, text: "Wash dishes" },
    { done: false, id: 4, taskListId: 2, text: "Sweep the house" },
    { done: false, id: 5, taskListId: 2, text: "Water all plants" },
    { done: false, id: 6, taskListId: 3, text: "John Wick (featuring Keanu Reeves)" },
    { done: false, id: 7, taskListId: 3, text: "Her (which doesn't feature Keanu)" },
];

const maxDialogHelpPages = 4;

const TopbarButtonStyle: React.CSSProperties = {
    padding: "0px",
    margin: "0px",
    borderRadius: "0px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "sans-serif",
    fontSize: "13px",
    background: "#c0c0c0",
    color: "black",
};

function saveTasksToStorage(nextTasks: Task[]) {
    if (typeof window !== "undefined") {
        window.localStorage.setItem("tasks", JSON.stringify(nextTasks));
    }
}

function saveListsToStorage(nextLists: TaskList[]) {
    if (typeof window !== "undefined") {
        window.localStorage.setItem("tasklists", JSON.stringify(nextLists));
    }
}

interface TaskItemProps {
    task: Task;
    hasLists: boolean;
    onMove: (taskId: number, direction: "up" | "down") => void;
    onSaveEdit: (taskId: number, nextText: string, nextDone: boolean) => void;
    onToggleDone: (taskId: number, nextDone: boolean) => void;
    onDelete: (taskId: number) => void;
}

function TaskItem({
    task,
    hasLists,
    onMove,
    onSaveEdit,
    onToggleDone,
    onDelete,
}: TaskItemProps) {
    const [editable, setEditable] = useState<boolean>(false);
    const [draftText, setDraftText] = useState<string>(task.text);
    const [draftDone, setDraftDone] = useState<boolean>(task.done);

    const inputId = `${task.taskListId}.${task.id}.text`;
    const checkboxId = `${task.taskListId}.${task.id}.done`;

    const handleEditToggle = () => {
        if (editable) {
            onSaveEdit(task.id, draftText, draftDone);
            setEditable(false);
        } else {
            setDraftText(task.text);
            setDraftDone(task.done);
            setEditable(true);
        }
    };

    const cursorStyle = hasLists ? "pointer" : "not-allowed";

    return (
        <div style={{
            border: "1px solid #6666665e",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            height: "35px",
        }}>
            <div style={{ display: "flex" }}>
                <button type="button"
                    className="hideOnMobile"
                    style={{
                        borderTop: "1px solid #6666665e",
                        borderBottom: "1px solid #6666665e",
                        borderLeft: "none",
                        borderRight: "black 1px solid",
                        height: "35px",
                        width: "35px",
                        cursor: cursorStyle,
                        ...TopbarButtonStyle,
                    }}
                    onClick={() => onMove(task.id, "up")}>
                    🡱
                </button>
                <button type="button"
                    className="hideOnMobile"
                    style={{
                        borderTop: "1px solid #6666665e",
                        borderBottom: "1px solid #6666665e",
                        borderLeft: "none",
                        borderRight: "black 1px solid",
                        height: "35px",
                        width: "35px",
                        cursor: cursorStyle,
                        ...TopbarButtonStyle,
                    }}
                    onClick={() => onMove(task.id, "down")}>
                    🡳
                </button>
                <button type="button"
                    style={{
                        borderTop: "1px solid #6666665e",
                        borderBottom: "1px solid #6666665e",
                        borderLeft: "none",
                        borderRight: "black 1px solid",
                        height: "35px",
                        width: "35px",
                        cursor: cursorStyle,
                        ...TopbarButtonStyle,
                    }}
                    onClick={handleEditToggle}>
                    {editable ? "💾" : "✏️"}
                </button>
                <button type="button"
                    style={{
                        borderTop: "1px solid #6666665e",
                        borderBottom: "1px solid #6666665e",
                        borderLeft: "none",
                        borderRight: "black 1px solid",
                        height: "35px",
                        width: "34px",
                        cursor: cursorStyle,
                        ...TopbarButtonStyle,
                    }}
                    onClick={() => onDelete(task.id)}>
                    ➖
                </button>
            </div>

            <input id={checkboxId}
                type="checkbox"
                style={{ transform: "scale(1.2)" }}
                checked={editable ? draftDone : task.done}
                onChange={(e) => {
                    const checked = e.target.checked;
                    if (editable) {
                        setDraftDone(checked);
                    } else {
                        onToggleDone(task.id, checked);
                    }
                }} />

            <div style={{ marginRight: "10px", width: "100%" }}>
                <label htmlFor={inputId}
                    className="hideOnMobile"
                    style={{ display: editable ? "none" : "inline-block", width: "100%" }}>
                    {task.done ? <s>{task.text}</s> : task.text}
                </label>

                <label htmlFor={inputId}
                    className="hideOnNonMobile"
                    style={{ display: editable ? "none" : "inline-block", width: "100%" }}>
                    {task.done ? (
                        <s>
                            {task.text.slice(0, 18)}
                            {task.text.length > 18 ? ".." : ""}
                        </s>
                    ) : (
                        <>
                            {task.text.slice(0, 18)}
                            {task.text.length > 18 ? ".." : ""}
                        </>
                    )}
                </label>

                <input id={inputId}
                    style={{ display: editable ? "inline" : "none", width: "100%" }}
                    type="text"
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)} />
            </div>
        </div>
    );
}

export default function TodoList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [taskLists, setTaskLists] = useState<TaskList[]>([]);
    const [activeTaskListId, setActiveTasklistId] = useState<number>(0);
    const [newListName, setNewListName] = useState<string>("");

    const dialogNewListRef = useRef<HTMLDialogElement>(null);
    const dialogHelpRef = useRef<HTMLDialogElement>(null);
    const [dialogHelpPage, setShowDialogHelpPage] = useState<number>(1);

    useEffect(() => {
        const lsTasks = window.localStorage.getItem("tasks");
        if (lsTasks) {
            const parsedTasks: Task[] = JSON.parse(lsTasks);
            setTasks(parsedTasks);
        }

        const lsTaskLists = window.localStorage.getItem("tasklists");
        if (lsTaskLists) {
            const parsedLists: TaskList[] = JSON.parse(lsTaskLists);
            setTaskLists(parsedLists);
            if (parsedLists.length > 0 && !parsedLists.some((l) => l.id === activeTaskListId)) {
                setActiveTasklistId(parsedLists[0].id);
            }
        }
    }, []);

    const updateAndSaveTasks = (updater: (prev: Task[]) => Task[]) => {
        setTasks((prev) => {
            const next = updater(prev);
            saveTasksToStorage(next);
            return next;
        });
    };

    const handleMoveTask = (taskId: number, direction: "up" | "down") => {
        if (taskLists.length === 0) return;

        const tasksForActiveList = tasks.filter((t) => t.taskListId === activeTaskListId);
        const indexInActive = tasksForActiveList.findIndex((t) => t.id === taskId);
        if (indexInActive === -1) return;

        const targetIndexInActive = direction === "up" ? indexInActive - 1 : indexInActive + 1;
        if (targetIndexInActive < 0 || targetIndexInActive >= tasksForActiveList.length) {
            alert("This task cannot be reordered that way.");
            return;
        }

        const currentTask = tasksForActiveList[indexInActive];
        const swapTask = tasksForActiveList[targetIndexInActive];

        const copyOfTasks = [...tasks];
        const fullIndexA = copyOfTasks.indexOf(currentTask);
        const fullIndexB = copyOfTasks.indexOf(swapTask);

        if (fullIndexA !== -1 && fullIndexB !== -1) {
            [copyOfTasks[fullIndexA], copyOfTasks[fullIndexB]] = [
                copyOfTasks[fullIndexB],
                copyOfTasks[fullIndexA],
            ];
            setTasks(copyOfTasks);
            saveTasksToStorage(copyOfTasks);
        }
    };

    const handleSaveEdit = (taskId: number, nextText: string, nextDone: boolean) => {
        updateAndSaveTasks((prev) =>
            prev.map((t) => (t.id === taskId ? { ...t, text: nextText, done: nextDone } : t))
        );
    };

    const handleToggleDone = (taskId: number, nextDone: boolean) => {
        updateAndSaveTasks((prev) =>
            prev.map((t) => (t.id === taskId ? { ...t, done: nextDone } : t))
        );
    };

    const handleDeleteTask = (taskId: number) => {
        if (taskLists.length === 0) return;
        updateAndSaveTasks((prev) => prev.filter((t) => t.id !== taskId));
    };

    const handleCreateList = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmed = newListName.trim();
        if (!trimmed) return;

        const newList: TaskList = {
            id: Date.now(),
            name: trimmed,
        };
        const updatedLists = [newList, ...taskLists];
        setTaskLists(updatedLists);
        setActiveTasklistId(newList.id);
        saveListsToStorage(updatedLists);
        setNewListName("");
        dialogNewListRef.current?.close();
    };

    const handleDeleteActiveList = () => {
        if (taskLists.length === 0) {
            alert("There's no lists to delete!");
            return;
        }

        const indexToRemove = taskLists.findIndex((l) => l.id === activeTaskListId);
        const safeIndex = indexToRemove === -1 ? 0 : indexToRemove;
        const removedList = taskLists[safeIndex];
        const updatedLists = taskLists.filter((_, idx) => idx !== safeIndex);
        const updatedTasks = tasks.filter((t) => t.taskListId !== removedList.id);

        setTaskLists(updatedLists);
        setTasks(updatedTasks);
        saveListsToStorage(updatedLists);
        saveTasksToStorage(updatedTasks);

        setActiveTasklistId(updatedLists.length > 0 ? updatedLists[0].id : 0);
    };

    const activeTasks = tasks.filter((t) => t.taskListId === activeTaskListId);

    return (
        <>
            <section style={{
                marginLeft: "10%",
                marginRight: "10%",
                alignSelf: "stretch",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0px 10px 5px 0px rgba(0,0,0,0.5)",
                backgroundColor: "#0D0E11",
            }}>
                {/* New list dialog */}
                <dialog ref={dialogNewListRef}
                    className={styles.dialog}
                    style={{ padding: "0px", borderRadius: "4px", overflowX: "hidden" }}>
                    <div style={{ display: "flex" }}>
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "10px",
                            margin: "10px",
                        }}>
                            <h3>Create a new To-do list</h3>
                            <p style={{ textWrap: "nowrap" }}>A to-do list must have a name or title.</p>
                            <form style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                                onSubmit={handleCreateList}>
                                <div style={{ display: "flex", flexDirection: "row", gap: "5px", alignItems: "center" }}>
                                    <label htmlFor="inputNewListName">New list name: </label>
                                    <input type="text"
                                        id="inputNewListName"
                                        maxLength={18}
                                        value={newListName}
                                        onChange={(e) => setNewListName(e.target.value)} />
                                </div>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    <button type="submit" style={{ minWidth: "80px", padding: "5px" }}>
                                        Confirm
                                    </button>
                                    <button type="button"
                                        onClick={() => {
                                            setNewListName("");
                                            dialogNewListRef.current?.close();
                                        }}
                                        style={{ minWidth: "80px", padding: "5px" }}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </dialog>

                {/* Help dialog */}
                <dialog ref={dialogHelpRef}
                    className={styles.dialog}
                    style={{ padding: "0px", borderRadius: "4px", overflowX: "hidden" }}>
                    <div style={{ display: "flex" }}>
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "10px",
                            margin: "10px",
                        }}>
                            <h3>
                                Help ({dialogHelpPage}/{maxDialogHelpPages})
                            </h3>
                            <div style={{ display: dialogHelpPage === 1 ? "block" : "none" }}>
                                <Image src="/professional/projects/react/webapps/todolist/todolist_help_p1.jpg"
                                    alt="Screenshot of the webapp with labels linking the ordered list to specific UI elements"
                                    width={330}
                                    height={140} />
                                <ol type="a">
                                    <li>(a) Click on the dropdown to switch lists</li>
                                    <li>(b) Click the [➕] plus button to create new list</li>
                                    <li>(c) Click the [➖] minus button to delete list</li>
                                </ol>
                            </div>
                            <div style={{ display: dialogHelpPage === 2 ? "block" : "none" }}>
                                <Image src="/professional/projects/react/webapps/todolist/todolist_help_p2.jpg"
                                    alt="Screenshot of the webapp with labels linking the ordered list to specific UI elements"
                                    width={330}
                                    height={140} />
                                <ol type="a">
                                    <li>(a) Click the [🗑️] trash button to delete all tasks</li>
                                </ol>
                            </div>
                            <div style={{ display: dialogHelpPage === 3 ? "block" : "none" }}>
                                <Image src="/professional/projects/react/webapps/todolist/todolist_help_p3.jpg"
                                    alt="Screenshot of the webapp with labels linking the ordered list to specific UI elements"
                                    width={330}
                                    height={140} />
                                <ol type="a">
                                    <li>(a) Displays statistics like total number of tasks</li>
                                    <li>(b) Click the [❔] question mark button to display this help message</li>
                                </ol>
                            </div>
                            <div style={{ display: dialogHelpPage === 4 ? "block" : "none" }}>
                                <Image src="/professional/projects/react/webapps/todolist/todolist_help_p4.jpg"
                                    alt="Screenshot of the webapp with labels linking the ordered list to specific UI elements"
                                    width={330}
                                    height={140} />
                                <ol type="a">
                                    <li>(a) Click the [🡱][🡳] arrows to reorder tasks</li>
                                    <li>(b) Click the [💾] save or [✏️] pencil button to begin editing a task</li>
                                    <li>(c) Click the [➖] minus button to delete the task</li>
                                    <li>(d) Click the [➕] plus button to add a new task</li>
                                </ol>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                                <button type="button"
                                    onClick={() => {
                                        setShowDialogHelpPage(
                                            dialogHelpPage === 1 ? maxDialogHelpPages : dialogHelpPage - 1
                                        );
                                    }}
                                    style={{ minWidth: "80px", padding: "5px" }}>
                                    Prev.
                                </button>
                                <button type="button"
                                    onClick={() => dialogHelpRef.current?.close()}
                                    style={{ minWidth: "80px", padding: "5px" }}>
                                    Close
                                </button>
                                <button type="button"
                                    onClick={() => {
                                        setShowDialogHelpPage(
                                            dialogHelpPage === maxDialogHelpPages ? 1 : dialogHelpPage + 1
                                        );
                                    }}
                                    style={{ minWidth: "80px", padding: "5px" }}>
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </dialog>

                {/* Menu bar at the top for manipulating all taskLists */}
                <div style={{
                    height: "35px",
                    width: "100%",
                    border: "1px solid grey",
                    display: "flex",
                    justifyContent: "space-between",
                }}>
                    <select id="selectAllTodolists"
                        style={{
                            flexGrow: "1",
                            borderRadius: "0px",
                            border: "1px solid grey",
                            boxSizing: "border-box",
                            paddingLeft: "5px",
                            cursor: taskLists.length === 0 ? "not-allowed" : "pointer",
                        }}
                        value={activeTaskListId}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                            setActiveTasklistId(Number(e.target.value));
                        }}
                        disabled={taskLists.length === 0}>
                        {taskLists.map((taskList, index) => (
                            <option value={taskList.id} key={`${taskList.id}_${index}`}>
                                {taskList.name} ({tasks.filter((eachTask) => eachTask.taskListId === taskList.id).length})
                            </option>
                        ))}
                    </select>

                    <div style={{ display: "flex", width: "70px" }}>
                        <button type="button"
                            style={{
                                borderTop: "none",
                                borderBottom: "none",
                                borderLeft: "none",
                                borderRight: "none",
                                flexBasis: "35px",
                                ...TopbarButtonStyle,
                                fontSize: "2rem",
                                cursor: "pointer",
                            }}
                            onClick={() => dialogNewListRef.current?.showModal()}>
                            +
                        </button>
                        <button type="button"
                            style={{
                                borderTop: "none",
                                borderBottom: "none",
                                borderLeft: "black 1px solid",
                                borderRight: "none",
                                flexBasis: "35px",
                                cursor: taskLists.length === 0 ? "not-allowed" : "pointer",
                                ...TopbarButtonStyle,
                                fontSize: "2.4rem",
                            }}
                            onClick={handleDeleteActiveList}>
                            -
                        </button>
                    </div>
                </div>

                {/* Middle part for all tasks for the active list, and sidebar for manipulating active list tasks */}
                <div style={{
                    display: "flex",
                    borderLeft: "1px solid grey",
                    borderRight: "1px solid grey",
                    borderBottom: "1px solid grey",
                }}>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        alignSelf: "stretch",
                        flexGrow: "1",
                        maxHeight: "456px",
                    }}>
                        <div style={{
                            overflowY: "scroll"
                        }}>
                            {activeTasks.map((eachTask) => (
                                <TaskItem key={eachTask.id}
                                    task={eachTask}
                                    hasLists={taskLists.length > 0}
                                    onMove={handleMoveTask}
                                    onSaveEdit={handleSaveEdit}
                                    onToggleDone={handleToggleDone}
                                    onDelete={handleDeleteTask} />
                            ))}
                        </div>

                        <button type="button"
                            style={{
                                border: "1px solid #6666665e",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "35px",
                                background: "#c0c0c0",
                                color: "black",
                                cursor: taskLists.length === 0 ? "not-allowed" : "pointer",
                                fontSize: "2rem",
                            }}
                            onClick={() => {
                                if (taskLists.length === 0) {
                                    alert("Create a task list first!");
                                    return;
                                }

                                updateAndSaveTasks((prev) => [
                                    ...prev,
                                    {
                                        done: false,
                                        id: Date.now(),
                                        taskListId: activeTaskListId,
                                        text: "New task",
                                    },
                                ]);
                            }}>
                            +
                        </button>
                    </div>

                    <div style={{
                        minHeight: "210px",
                        width: "35px",
                        borderLeft: "1px solid grey",
                        display: "flex",
                        flexDirection: "column-reverse",
                    }}>
                        <button type="button"
                            style={{
                                borderTop: "white 1px solid",
                                borderBottom: "none",
                                borderLeft: "none",
                                borderRight: "none",
                                width: "100%",
                                height: "35px",
                                ...TopbarButtonStyle,
                                background: "#14161B",
                                cursor: "pointer",
                            }}
                            onClick={() => {
                                updateAndSaveTasks((prev) =>
                                    prev.filter((eachTask) => eachTask.taskListId !== activeTaskListId)
                                );
                            }}>
                            🗑️
                        </button>
                    </div>
                </div>

                {/* Footer with statistics and Help button */}
                <div style={{
                    height: "35px",
                    width: "100%",
                    borderLeft: "1px solid grey",
                    borderRight: "1px solid grey",
                    borderBottom: "1px solid grey",
                    display: "flex",
                    justifyContent: "space-between",
                }}>
                    <button type="button"
                        style={{
                            borderTop: "none",
                            borderBottom: "none",
                            borderLeft: "none",
                            borderRight: "1px solid white",
                            flexBasis: "35px",
                            cursor: "pointer",
                            ...TopbarButtonStyle,
                            background: "#14161B",
                        }}
                        onClick={() => dialogHelpRef.current?.showModal()}>
                        ❔
                    </button>
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        paddingRight: "10px",
                    }}>
                        <span>Total Tasks: {tasks.length}</span>
                    </div>
                </div>
            </section>

            {/* Sample data and debug actions */}
            <section style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                paddingLeft: "10%",
                paddingRight: "10%",
            }}>
                <button type="button"
                    style={{
                        borderRadius: "10px",
                        background: "lightgrey",
                        color: "black",
                        padding: "10px 16px",
                        marginBottom: "30px",
                        marginTop: "30px",
                        border: "1px solid #918f8f",
                        boxShadow: "0px 5px 5px grey",
                        cursor: "pointer",
                    }}
                    onClick={() => {
                        setTaskLists(testDataLists);
                        setTasks(testDataTasks);
                        setActiveTasklistId(testDataLists[0].id);
                        saveListsToStorage(testDataLists);
                        saveTasksToStorage(testDataTasks);
                    }}>
                    Load sample data
                </button>
                <button type="button"
                    style={{
                        borderRadius: "10px",
                        background: "lightgrey",
                        color: "black",
                        padding: "10px 16px",
                        marginBottom: "30px",
                        marginTop: "30px",
                        border: "1px solid #918f8f",
                        boxShadow: "0px 5px 5px grey",
                        cursor: "pointer",
                    }}
                    onClick={() => {
                        console.log(taskLists);
                        console.log(tasks);
                    }}>
                    console.log
                </button>
            </section>
        </>
    );
}