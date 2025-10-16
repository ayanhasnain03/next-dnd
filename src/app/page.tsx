"use client"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { restrictToVerticalAxis, restrictToParentElement } from "@dnd-kit/modifiers"
import { useState } from "react";
import { SortableCard } from "@/components/sortable-card";
import { toast } from "sonner";
import { Plus, Layers, Sparkles, Zap, ArrowUpDown, Star, Edit3, Trash2 } from "lucide-react";
import { ModuleForm } from "@/components/module-form";
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog";

export type ItemType = {
  id: string;
  name: string;
  description?: string;
  color?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'active' | 'inactive' | 'pending';
}

export default function Home() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<ItemType | null>(null);
  const [deletingModule, setDeletingModule] = useState<ItemType | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const [items, setItems] = useState<ItemType[]>([
    {
      name: 'Dashboard Module',
      id: "1693653637084",
      description: "Main dashboard with analytics and metrics",
      color: "bg-gradient-to-r from-blue-500 to-blue-600",
      priority: 'high',
      status: 'active'
    },
    {
      name: 'User Management',
      id: "1693653637086",
      description: "Handle user accounts and permissions",
      color: "bg-gradient-to-r from-green-500 to-green-600",
      priority: 'high',
      status: 'active'
    },
    {
      name: 'Content Editor',
      id: "1693653637088",
      description: "Rich text editor for content creation",
      color: "bg-gradient-to-r from-orange-500 to-orange-600",
      priority: 'medium',
      status: 'active'
    },
    {
      name: 'Settings Panel',
      id: "1693653637090",
      description: "Application configuration and preferences",
      color: "bg-gradient-to-r from-purple-500 to-purple-600",
      priority: 'low',
      status: 'active'
    },
  ]);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    setItems((prevItems) => {
      toast.success("Order updated successfully!", {
        description: "Your modules have been reorganized.",
        duration: 2000,
      });
      const oldIndex = prevItems.findIndex((item) => item.id === active.id);
      const newIndex = prevItems.findIndex((item) => item.id === over.id);
      return arrayMove(prevItems, oldIndex, newIndex);
    });
  }

  function handleDelete(idToDelete: string) {
    const moduleToDelete = items.find(item => item.id === idToDelete);
    if (moduleToDelete) {
      setDeletingModule(moduleToDelete);
      setIsDeleteDialogOpen(true);
    }
  }

  function confirmDelete() {
    if (deletingModule) {
      setItems((prevItems) => {
        toast.success("Module deleted", {
          description: `${deletingModule.name} has been removed.`,
          duration: 2000,
        });
        return prevItems.filter(item => item.id !== deletingModule.id);
      });
      setDeletingModule(null);
    }
  }

  function handleEdit(idToEdit: string) {
    const moduleToEdit = items.find(item => item.id === idToEdit);
    if (moduleToEdit) {
      setEditingModule(moduleToEdit);
      setIsEditDialogOpen(true);
    }
  }

  function handleAddNew() {
    setIsAddDialogOpen(true);
  }

  function handleAddModule(moduleData: Omit<ItemType, 'id'>) {
    const newItem: ItemType = {
      id: Date.now().toString(),
      ...moduleData,
    };
    setItems(prev => [...prev, newItem]);
    toast.success("New module added!", {
      description: `${moduleData.name} has been created successfully.`,
      duration: 2000,
    });
  }

  function handleUpdateModule(moduleData: Omit<ItemType, 'id'>) {
    if (editingModule) {
      setItems((prevItems) => {
        toast.success("Module updated!", {
          description: `${moduleData.name} has been updated successfully.`,
          duration: 2000,
        });
        return prevItems.map(item =>
          item.id === editingModule.id
            ? { ...item, ...moduleData }
            : item
        );
      });
      setEditingModule(null);
    }
  }

  function handlePriorityChange(id: string, newPriority: 'low' | 'medium' | 'high') {
    setItems((prevItems) => {
      const updatedItems = prevItems.map(item =>
        item.id === id
          ? { ...item, priority: newPriority }
          : item
      );
      const updatedItem = updatedItems.find(item => item.id === id);
      toast.success("Priority updated!", {
        description: `${updatedItem?.name} priority changed to ${newPriority}.`,
        duration: 2000,
      });
      return updatedItems;
    });
  }

  function handleStatusChange(id: string, newStatus: 'active' | 'inactive' | 'pending') {
    setItems((prevItems) => {
      const updatedItems = prevItems.map(item =>
        item.id === id
          ? { ...item, status: newStatus }
          : item
      );
      const updatedItem = updatedItems.find(item => item.id === id);
      toast.success("Status updated!", {
        description: `${updatedItem?.name} status changed to ${newStatus}.`,
        duration: 2000,
      });
      return updatedItems;
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary rounded-lg">
              <Layers className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-semibold text-foreground">
              Module Manager
            </h1>
          </div>
          <p className="text-muted-foreground">
            Organize and manage your application modules with drag-and-drop functionality
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border rounded-lg p-4">
            <div className="text-2xl font-semibold text-foreground">{items.length}</div>
            <div className="text-sm text-muted-foreground">Total Modules</div>
          </div>
          <div className="bg-card border rounded-lg p-4">
            <div className="text-2xl font-semibold text-green-600">{items.filter(i => i.status === 'active').length}</div>
            <div className="text-sm text-muted-foreground">Active</div>
          </div>
          <div className="bg-card border rounded-lg p-4">
            <div className="text-2xl font-semibold text-orange-600">{items.filter(i => i.priority === 'high').length}</div>
            <div className="text-sm text-muted-foreground">High Priority</div>
          </div>
          <div className="bg-card border rounded-lg p-4">
            <div className="text-2xl font-semibold text-blue-600">{items.filter(i => i.status === 'pending').length}</div>
            <div className="text-sm text-muted-foreground">Pending</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <Card className="border">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-semibold text-card-foreground">
                    Modules
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Drag to reorder modules
                  </CardDescription>
                </div>
                <Button
                  onClick={handleAddNew}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Module
                </Button>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                modifiers={[restrictToVerticalAxis, restrictToParentElement]}
              >
                <SortableContext items={items} strategy={verticalListSortingStrategy}>
                  <div className="space-y-2">
                    {items.length === 0 ? (
                      <div className="text-center py-12 text-muted-foreground">
                        <Layers className="h-8 w-8 mx-auto mb-3 opacity-50" />
                        <p className="text-sm">No modules yet</p>
                        <p className="text-xs text-muted-foreground">Click "Add Module" to get started</p>
                      </div>
                    ) : (
                      items.map((item: ItemType) => (
                        <SortableCard
                          key={item.id}
                          id={item.id}
                          name={item.name}
                          description={item.description}
                          color={item.color}
                          priority={item.priority}
                          status={item.status}
                          onDelete={handleDelete}
                          onEdit={handleEdit}
                          onPriorityChange={handlePriorityChange}
                          onStatusChange={handleStatusChange}
                        />
                      ))
                    )}
                  </div>
                </SortableContext>
              </DndContext>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialogs */}
      <ModuleForm
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onSubmit={handleAddModule}
        title="Add New Module"
        description="Create a new module for your application."
      />

      <ModuleForm
        isOpen={isEditDialogOpen}
        onClose={() => {
          setIsEditDialogOpen(false);
          setEditingModule(null);
        }}
        onSubmit={handleUpdateModule}
        initialData={editingModule || undefined}
        title="Edit Module"
        description="Update the module details."
      />

      <DeleteConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setDeletingModule(null);
        }}
        onConfirm={confirmDelete}
        moduleName={deletingModule?.name || ""}
      />
    </div>
  );
}
