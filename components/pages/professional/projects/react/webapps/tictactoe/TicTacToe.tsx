'use client'

import { useI18n } from "@/components/Providers/I18nProvider";
import { useState, useMemo, type CSSProperties, useEffect, useCallback } from "react";


type Player = {
    id: number,
    username: string,
    symbol: string,
    isBot: boolean,
}

type Square = {
    id: string,  // e.g. "A1", "B2", etc
    owner: Player | null,
}
type Board = Square[][];

type GameConfig = {
    boardRows: number,
    boardColumns: number,
    winLength: number,
}

// Used when no players have been set up yet
const DEFAULT_PLAYERS: Player[] = [
    {
        id: 1,
        username: "Player 1",
        symbol: "🛡️",
        isBot: false
    },
    {
        id: 2,
        username: "Player 2",
        symbol: "🗡️",
        isBot: true
    },
];

// [row step, column step]: horizontal, vertical, diagonal down-right, diagonal down-left
const DIRECTIONS = [[0, 1], [1, 0], [1, 1], [1, -1]];

const START_BUTTON_STYLE: React.CSSProperties = {
    height: "min-content",
    fontSize: "1rem",
    fontWeight: "bold",
    backgroundColor: "#0B0F0C",
    borderRadius: "5px",
    border: "2px solid color-mix(in oklab, #0B0F0C, white 20%)",
    padding: "10px 7px",
    cursor: "pointer",
    width: "100%",
};

function createBoard(rows: number, cols: number): Board {
    return Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => ({ id: getCellName(r, c), owner: null }))
    );
}

/**
 * Checks only the lines through the square just played, instead of the whole board.
 * @returns true if that square's owner now has at least winLength in a row
 */
function hasWon(board: Board, row: number, col: number, winLength: number): boolean {
    const owner = board[row][col].owner;
    if (!owner) return false;

    return DIRECTIONS.some(([dr, dc]) => {
        let count = 1; // the square just played

        // Walk outward in both directions along this line
        for (const sign of [1, -1]) {
            let r = row + dr * sign;
            let c = col + dc * sign;
            while (board[r]?.[c]?.owner?.id === owner.id) {
                count++;
                r += dr * sign;
                c += dc * sign;
            }
        }

        return count >= winLength;
    });
}

type DiffMove = {
    turn: number;
    player: Player;
    cellId: string;
};

function getMoveFromBoards(prevBoard: Board, nextBoard: Board, turnNumber: number): DiffMove | null {
    for (let r = 0; r < nextBoard.length; r++) {
        for (let c = 0; c < nextBoard[r].length; c++) {
            const prevOwnerId = prevBoard[r]?.[c]?.owner?.id;
            const nextOwner = nextBoard[r][c].owner;

            if (nextOwner && prevOwnerId !== nextOwner.id) {
                return {
                    turn: turnNumber,
                    player: nextOwner,
                    cellId: nextBoard[r][c].id,
                };
            }
        }
    }
    return null;
}

/**
 * Row 0 is "A", row 1 is "B", ...; column 0 is "1", column 1 is "2", ...
 * (letters stop making sense past 26 rows)
 * @returns e.g. getCellName(0, 0) is "A1", getCellName(1, 2) is "B3"
 */
export function getCellName(row: number, col: number): string {
    return String.fromCharCode(65 + row) + (col + 1);
}

/**
 * A grid of boardRows x boardCols cells, each one a button named like "A1", "A2", "B1", ...
 * @param props.boardRows - Number of rows
 * @param props.boardCols - Number of columns
 * @param props.onCellClick - Called with the clicked cell's name (e.g. "A1") and its zero-based row and column
 * @param props.getCellMark - Text to show in a cell instead of its name (e.g. a player's symbol), or null to show the name
 * @param props.isCellDisabled - True when a cell can't be played. It stays focusable, but clicking it does nothing
 */
export const Board = ({
    boardRows,
    boardCols,
    onCellClick,
    getCellMark,
    isCellDisabled,
}: {
    boardRows: number,
    boardCols: number,
    onCellClick?: (name: string, row: number, col: number) => void,
    getCellMark?: (row: number, col: number) => string | null | undefined,
    isCellDisabled?: (row: number, col: number) => boolean,
}) => {

    // Only recomputed when the board size changes
    const cells = useMemo(
        () => Array.from({ length: boardRows * boardCols }, (_, i) => {
            const row = Math.floor(i / boardCols);
            const col = i % boardCols;
            return { name: getCellName(row, col), row, col };
        }),
        [boardRows, boardCols],
    );

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: `repeat(${boardCols}, 1fr)`,
                gridTemplateRows: `repeat(${boardRows}, 1fr)`,
                gap: "2px",
                aspectRatio: `calc(${boardCols} / ${boardRows})`,
                inlineSize: "min(100%, 40rem)",
                containerType: "inline-size",
            } as CSSProperties}>
            {
                cells.map(({ name, row, col }) => {
                    const mark = getCellMark?.(row, col);
                    const disabled = isCellDisabled?.(row, col) ?? false;

                    return (
                        <div key={name} style={{
                            display: "grid",
                        }}>
                            <button type="button"
                                style={{
                                    font: `min(2rem, calc(40cqi / ${boardCols})) system-ui, sans-serif`,
                                    color: "CanvasText",
                                    background:
                                        !disabled
                                            ? "color-mix(in oklab, CanvasText, Canvas 60%)"
                                            : "color-mix(in oklab, CanvasText, Canvas 90%)",
                                    border: "none",
                                    cursor: disabled ? "default" : "pointer",
                                }}
                                // Keep the cell's position in its accessible name once a mark replaces "A1"
                                aria-label={mark ? `${name}: ${mark}` : undefined}
                                aria-disabled={disabled}
                                onClick={() => {
                                    if (!disabled) onCellClick?.(name, row, col);
                                }}>
                                {mark ?? name}
                            </button>
                        </div>
                    )
                })
            }
        </div>
    )
}


/**
 * Returns a new board where the square at row/col belongs to the player.
 * Only the changed row is copied, the other rows are shared with the old board.
 */
function claimSquare(board: Board, row: number, col: number, player: Player): Board {
    return board.map((squares, r) =>
        r === row
            ? squares.map((square, c) => (c === col ? { ...square, owner: player } : square))
            : squares
    );
}

/**
 * Randomly claims one unowned square for the bot.
 * @param board the board to play on (not modified)
 * @param player who the claimed square will belong to
 * @returns the new board plus the claimed square's row and col (needed for hasWon), or null if no square is free
 */
function botMove(board: Board, player: Player): { board: Board, row: number, col: number } | null {
    // Collect the [row, col] of every unowned square
    const freeSquares: [number, number][] = [];
    board.forEach((squares, r) =>
        squares.forEach((square, c) => {
            if (!square.owner) freeSquares.push([r, c]);
        })
    );

    if (freeSquares.length === 0) return null;

    const [row, col] = freeSquares[Math.floor(Math.random() * freeSquares.length)];

    return { board: claimSquare(board, row, col, player), row, col };
}









export default function TicTacToe() {

    // Game config
    const [gameConfig, setGameConfig] = useState<GameConfig>({
        boardRows: 3,
        boardColumns: 3,
        winLength: 3,
    });

    // Game states
    const [playersOrder, setPlayersOrder] = useState<Player[]>([]);
    const [history, setHistory] = useState<Board[]>([createBoard(gameConfig.boardRows, gameConfig.boardColumns)]); // history[turn] is the board being shown
    const [turn, setTurn] = useState<number>(0);
    const [state, setState] = useState<"ended" | "ongoing" | "empty">("empty");
    const [winner, setWinner] = useState<Player | null>(null);

    // Derived from the states above, not stored separately
    const board: Board | undefined = history[turn];
    const currentPlayer: Player | undefined = playersOrder[turn % playersOrder.length];

    /**
     * Starts a new game with the current playersOrder and resets all other states.
     * If playersOrder has fewer than 2 players, uses DEFAULT_PLAYERS instead.
     */
    const startGame = () => {
        setPlayersOrder(playersOrder.length >= 2 ? playersOrder : DEFAULT_PLAYERS);
        setHistory([createBoard(gameConfig.boardRows, gameConfig.boardColumns)]);
        setTurn(0);
        setWinner(null);
        setState("ongoing");
    };

    // True while it's the bot's turn to play
    const isBotTurn = state === "ongoing" && !!currentPlayer?.isBot;
    const BOT_DELAY_MS = 600; // 0.6 seconds

    /**
     * Gives a square to a player, then checks for a win or a draw.
     * Used for both human clicks and the bot's move.
     */
    const applyMove = useCallback((row: number, col: number, player: Player) => {
        if (state !== "ongoing" || !board) {
            return;
        }
        if (board[row][col].owner) {
            return;
        }

        const nextBoard = claimSquare(board, row, col, player);
        // history[turn] is the board being shown, so anything after it is replaced
        setHistory([...history.slice(0, turn + 1), nextBoard]);
        setTurn(turn + 1);
        if (hasWon(nextBoard, row, col, gameConfig.winLength)) {
            setWinner(player);
            setState("ended");
        } else if (turn + 1 === gameConfig.boardRows * gameConfig.boardColumns) {
            setState("ended"); // board full, no winner
        }
    }, [state, board, history, turn, gameConfig]);

    const handleCellClick = (_name: string, row: number, col: number) => {
        // ignore clicks while the bot is playing
        if (!currentPlayer || isBotTurn) {
            return;
        }
        applyMove(row, col, currentPlayer);
    };

    // The bot plays on its own turn, after a short pause so the move is easy to follow
    useEffect(() => {
        if (!isBotTurn || !board || !currentPlayer) return;

        const timeoutId = setTimeout(() => {
            const move = botMove(board, currentPlayer);
            if (move) applyMove(move.row, move.col, currentPlayer);
        }, BOT_DELAY_MS);

        // Cancels a pending bot move if the game is restarted or the page is left
        return () => clearTimeout(timeoutId);
    }, [isBotTurn, board, currentPlayer, applyMove]);




    // const handleCellClick = (_name: string, row: number, col: number) => {
    //     if (state !== "ongoing" || !board || !currentPlayer) return;
    //     if (board[row][col].owner) return;

    //     // Copy only the changed row, the other rows are shared with the previous board
    //     const nextBoard: Board = board.map((squares, r) =>
    //         r === row
    //             ? squares.map((square, c) => (c === col ? { ...square, owner: currentPlayer } : square))
    //             : squares
    //     );

    //     // history[turn] is the board being shown, so anything after it is replaced
    //     setHistory([...history.slice(0, turn + 1), nextBoard]);
    //     setTurn(turn + 1);

    //     if (hasWon(nextBoard, row, col, gameConfig.winLength)) {
    //         setWinner(currentPlayer);
    //         setState("ended");
    //     } else if (turn + 1 === gameConfig.boardRows * gameConfig.boardColumns) {
    //         setState("ended"); // board full, no winner
    //     }
    // };

    let status = "Press New game to start.";
    if (state !== "empty") {
        if (state === "ongoing" && currentPlayer) {
            status = `${currentPlayer.username}'s turn (${currentPlayer.symbol})`;
        } else if (winner) {
            status = `${winner.username} wins!`;
        } else if (board) {
            status = "It's a draw.";
        }
    }

    const { i18n } = useI18n();

    return (
        <div style={{
            minWidth: "320px",
            border: "1px solid grey",
            boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.5)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            padding: "1rem",
        }}>
            {/* Title */}
            <h2>🛡️ Tic Tac Toe 🗡️</h2>
            {/* Instructions */}
            <p style={{ fontSize: "0.9rem", }}>
                {i18n.pages.professional.projects.react.webapps.tictactoe.tictactoe.instructions}
            </p>
            {/* Details */}
            <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                alignItems: "center",
                // border: "1px solid red",
                // width: "100%",
            }}>
                {/* Status message */}
                <p role="status"
                    style={{
                        color: "#7DF08A",
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        height: "1.5rem",
                    }}
                >
                    {status}
                </p>
                {/* New game / Restart button */}
                <button type="button" onClick={startGame}
                    style={{
                        ...START_BUTTON_STYLE,
                        ...{ color: state === "empty" || state === "ended" ? "#7DF08A" : "white" }
                    }}>
                    {
                        state === "empty" || state === "ended" ? "New game" : "Restart"
                    }
                </button>
                {/* History display */}
                <div style={{
                    display: "flex", flexDirection: "column", gap: "0.5rem",
                    padding: "0.5rem",
                    height: "7rem",
                    maxHeight: "7rem",
                    overflowY: "scroll",
                    border: "1px solid grey",
                    borderRadius: "5px",
                    minWidth: "330px"
                }}>
                    {
                        history.slice(0, turn).map((prevBoard, index) => {
                            const nextBoard = history[index + 1];
                            if (!nextBoard) return null;

                            const move = getMoveFromBoards(prevBoard, nextBoard, index + 1);
                            if (!move) return null;

                            return (
                                <div key={move.turn}>
                                    Turn {move.turn}: {move.player.username} ({move.player.symbol}) claims {move.cellId}
                                </div>
                            );
                        })
                    }
                    {
                        history.length > turn && turn === 0 && <li>...</li>
                    }
                </div>
            </div>
            {/* Board */}
            {
                board &&
                <Board boardRows={gameConfig.boardRows}
                    boardCols={gameConfig.boardColumns}
                    onCellClick={handleCellClick}
                    getCellMark={(row, col) => board[row][col].owner?.symbol}
                    isCellDisabled={(row, col) => state !== "ongoing" || board[row][col].owner !== null} />
            }
        </div>
    );
}