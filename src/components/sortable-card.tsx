import { ItemType } from "@/app/page"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from '@dnd-kit/utilities';
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { GripHorizontal, TrashIcon, Edit3, Circle, Clock, CheckCircle } from "lucide-react"
import { useState } from "react";

export const SortableCard = ({
    id,
    name,
    description,
    color,
    priority,
    status,
    onDelete,
    onEdit,
    onPriorityChange,
    onStatusChange
}: {
    id: string,
    name: string,
    description?: string,
    color?: string,
    priority?: 'low' | 'medium' | 'high',
    status?: 'active' | 'inactive' | 'pending',
    onDelete: (id: string) => void;
    onEdit: (id: string) => void;
    onPriorityChange: (id: string, priority: 'low' | 'medium' | 'high') => void;
    onStatusChange: (id: string, status: 'active' | 'inactive' | 'pending') => void;
}) => {
    const [isHovered, setIsHovered] = useState(false);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id
    })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 1000 : 'auto',
    };

    const getPriorityColor = (priority?: string) => {
        switch (priority) {
            case 'high': return 'text-red-600';
            case 'medium': return 'text-yellow-600';
            case 'low': return 'text-green-600';
            default: return 'text-muted-foreground';
        }
    };

    const getStatusIcon = (status?: string) => {
        switch (status) {
            case 'active': return <CheckCircle className="h-3 w-3 text-green-600" />;
            case 'inactive': return <Circle className="h-3 w-3 text-gray-400" />;
            case 'pending': return <Clock className="h-3 w-3 text-yellow-600" />;
            default: return <Circle className="h-3 w-3 text-gray-400" />;
        }
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            key={id}
            className={`${isDragging ? 'opacity-50' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Card className={`
                group relative border bg-card hover:bg-card/95
                ${isDragging ? 'shadow-lg ring-1 ring-primary/20' : 'hover:shadow-sm'}
            `}>
                {/* Accent indicator */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 ${color || 'bg-primary'}`} />

                <div className="p-4">
                    <div className="flex items-center justify-between gap-4">
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`w-2 h-2 rounded-full ${color?.replace('bg-gradient-to-r', 'bg-blue-500') || 'bg-primary'} flex-shrink-0`} />
                                <h3 className="text-base font-medium text-card-foreground truncate">
                                    {name}
                                </h3>
                                {priority === 'high' && (
                                    <div className="px-1.5 py-0.5 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-xs font-medium rounded">
                                        High
                                    </div>
                                )}
                            </div>
                            {description && (
                                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                                    {description}
                                </p>
                            )}

                            {/* Status and Priority */}
                            <div className="flex items-center gap-3 text-xs">
                                <div className="flex items-center gap-1">
                                    {getStatusIcon(status)}
                                    <select
                                        value={status || 'active'}
                                        onChange={(e) => onStatusChange(id, e.target.value as 'active' | 'inactive' | 'pending')}
                                        className="bg-transparent border-none text-muted-foreground cursor-pointer focus:outline-none text-xs"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                        <option value="pending">Pending</option>
                                    </select>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className={`w-1.5 h-1.5 rounded-full ${getPriorityColor(priority).replace('text-', 'bg-')}`} />
                                    <select
                                        value={priority || 'medium'}
                                        onChange={(e) => onPriorityChange(id, e.target.value as 'low' | 'medium' | 'high')}
                                        className="bg-transparent border-none cursor-pointer focus:outline-none text-xs"
                                        style={{ color: getPriorityColor(priority).replace('text-', '') }}
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className={`
                            flex items-center gap-1
                            ${isHovered || isDragging ? 'opacity-100' : 'opacity-0'}
                        `}>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onEdit(id)}
                                className="h-7 w-7 p-0 hover:bg-accent"
                                title="Edit module"
                            >
                                <Edit3 className="h-3.5 w-3.5 text-muted-foreground" />
                            </Button>

                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onDelete(id)}
                                className="h-7 w-7 p-0 hover:bg-destructive/10 text-destructive"
                                title="Delete module"
                            >
                                <TrashIcon className="h-3.5 w-3.5" />
                            </Button>

                            <div className="w-px h-4 bg-border mx-1" />

                            <Button
                                {...attributes}
                                {...listeners}
                                variant="ghost"
                                size="sm"
                                className={`
                                    h-7 w-7 p-0 hover:bg-accent cursor-grab active:cursor-grabbing
                                    ${isDragging ? 'bg-accent' : ''}
                                `}
                                aria-describedby={`DndContext-${id}`}
                                title="Drag to reorder"
                            >
                                <GripHorizontal className={`h-3.5 w-3.5 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}
