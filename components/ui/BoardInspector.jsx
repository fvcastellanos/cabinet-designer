'use client';
import { Card, Form, ListGroup, Button, Badge } from 'react-bootstrap';
import { useBoardStore } from '@/store/useBoardStore';

export default function BoardInspector() {
  const boards = useBoardStore(state => state.boards);
  const selectedBoardIds = useBoardStore(state => state.selectedBoardIds);
  const selectBoard = useBoardStore(state => state.selectBoard);
  const updateBoard = useBoardStore(state => state.updateBoard);
  const removeBoard = useBoardStore(state => state.removeBoard);

  const selectedBoards = boards.filter(board => selectedBoardIds.includes(board.id));

  return (
    <Card style={{ marginTop: '0.5em' }}>
      <Card.Header>Tableros</Card.Header>

      {/* Lista completa de tableros */}
      <ListGroup variant="flush">
        {boards.length === 0 && (
          <ListGroup.Item className="text-muted">Sin tableros</ListGroup.Item>
        )}

        {boards.map(board => (
          <ListGroup.Item
            key={board.id}
            action
            active={selectedBoardIds.includes(board.id)}
            onClick={(event) => selectBoard(board.id, event.shiftKey)}
            className="d-flex justify-content-between align-items-center"
          >
            <span>{board.name}</span>
            <Button
              size="sm"
              variant="outline-danger"
              onClick={(event) => {
                event.stopPropagation();
                removeBoard(board.id);
              }}
            >
              ✕
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {/* Propiedades de la selección */}
      <Card.Body className="border-top">
        {selectedBoards.length === 0 && (
          <span className="text-muted">
            Selecciona uno o más tableros (Shift + clic para varios)
          </span>
        )}

        {selectedBoards.length === 1 && (
          <SingleBoardEditor board={selectedBoards[0]} updateBoard={updateBoard} />
        )}

        {selectedBoards.length > 1 && (
          <MultiBoardEditor
            selectedBoards={selectedBoards}
            updateBoard={updateBoard}
            removeBoard={removeBoard}
          />
        )}
      </Card.Body>
    </Card>
  );
}

function SingleBoardEditor({ board, updateBoard }) {
  return (
    <>
      <Form.Label>Color</Form.Label>
      <Form.Control
        type="color"
        value={board.color}
        onChange={(event) => updateBoard(board.id, { color: event.target.value })}
      />

      <Form.Label className="mt-2">Ancho (m)</Form.Label>
      <Form.Control
        type="number"
        step="0.001"
        value={board.dimensions.x}
        onChange={(event) =>
          updateBoard(board.id, {
            dimensions: { ...board.dimensions, x: Number(event.target.value) },
          })
        }
      />

      <Form.Label className="mt-2">Alto (m)</Form.Label>
      <Form.Control
        type="number"
        step="0.001"
        value={board.dimensions.y}
        onChange={(event) =>
          updateBoard(board.id, {
            dimensions: { ...board.dimensions, y: Number(event.target.value) },
          })
        }
      />

      <Form.Label className="mt-2">Grosor (m)</Form.Label>
      <Form.Control
        type="number"
        step="0.001"
        value={board.dimensions.z}
        onChange={(event) =>
          updateBoard(board.id, {
            dimensions: { ...board.dimensions, z: Number(event.target.value) },
          })
        }
      />
    </>
  );
}

function MultiBoardEditor({ selectedBoards, updateBoard, removeBoard }) {
  return (
    <>
      <div className="mb-2">
        {selectedBoards.map(board => (
          <Badge key={board.id} bg="secondary" className="me-1">
            {board.name}
          </Badge>
        ))}
      </div>

      <Form.Label>Color común</Form.Label>
      <Form.Control
        type="color"
        defaultValue="#DEB887"
        onChange={(event) =>
          selectedBoards.forEach(board => updateBoard(board.id, { color: event.target.value }))
        }
      />

      <Button
        variant="danger"
        className="w-100 mt-3"
        onClick={() => selectedBoards.forEach(board => removeBoard(board.id))}
      >
        Eliminar seleccionados
      </Button>
    </>
  );
}
