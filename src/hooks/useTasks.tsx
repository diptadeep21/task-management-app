import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { useToast } from "@/hooks/use-toast";

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: "pending" | "in_progress" | "completed";
  created_at: string;
  updated_at: string;
}

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchTasks = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({
        title: "Error fetching tasks",
        description: error.message,
        variant: "destructive",
      });
    } else {
      setTasks(data as Task[]);
    }
    setLoading(false);
  };

  const createTask = async (title: string, description: string, status: Task["status"]) => {
    if (!user) return { error: new Error("Not authenticated") };

    const { data, error } = await supabase
      .from("tasks")
      .insert({
        title,
        description: description || null,
        status,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) {
      toast({
        title: "Error creating task",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }

    toast({
      title: "Task created",
      description: "Your task has been created successfully.",
    });
    setTasks((prev) => [data as Task, ...prev]);
    return { error: null };
  };

  const updateTask = async (id: string, updates: Partial<Omit<Task, "id" | "user_id" | "created_at" | "updated_at">>) => {
    const { data, error } = await supabase
      .from("tasks")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      toast({
        title: "Error updating task",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }

    toast({
      title: "Task updated",
      description: "Your task has been updated successfully.",
    });
    setTasks((prev) => prev.map((task) => (task.id === id ? (data as Task) : task)));
    return { error: null };
  };

  const deleteTask = async (id: string) => {
    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id);

    if (error) {
      toast({
        title: "Error deleting task",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }

    toast({
      title: "Task deleted",
      description: "Your task has been deleted successfully.",
    });
    setTasks((prev) => prev.filter((task) => task.id !== id));
    return { error: null };
  };

  useEffect(() => {
    if (user) {
      fetchTasks();
    } else {
      setTasks([]);
      setLoading(false);
    }
  }, [user]);

  return {
    tasks,
    loading,
    createTask,
    updateTask,
    deleteTask,
    refetch: fetchTasks,
  };
};
