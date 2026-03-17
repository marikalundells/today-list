import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import SortableItem from './SortableItem';

function List({ todos, complete, remove, edit, setPriority, reorder }) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = ({ active, over }) => {
    if (active.id === over?.id) return;
    const oldIndex = todos.findIndex(t => t.id === active.id);
    const newIndex = todos.findIndex(t => t.id === over.id);
    reorder(arrayMove(todos, oldIndex, newIndex));
  };

  if (todos.length === 0) {
    return <div className="list-empty">No tasks yet. Add something above.</div>;
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <ul className="list">
          {todos.map((todo) => (
            <SortableItem
              key={todo.id}
              todo={todo}
              complete={complete}
              remove={remove}
              edit={edit}
              setPriority={setPriority}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}

export default List;

