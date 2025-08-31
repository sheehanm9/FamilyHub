import React, { useState } from "react";
import { format, addDays, startOfWeek, addWeeks, subWeeks } from "date-fns";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingCart,
  Utensils,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Meal {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  date: Date;
  mealType: "breakfast" | "lunch" | "dinner";
}

interface MealPlannerProps {
  initialMeals?: Meal[];
}

const MealPlanner = ({ initialMeals = [] }: MealPlannerProps) => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [view, setView] = useState<"weekly" | "monthly">("weekly");
  const [meals, setMeals] = useState<Meal[]>(initialMeals);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedMealType, setSelectedMealType] = useState<
    "breakfast" | "lunch" | "dinner"
  >("dinner");

  // Generate days for weekly view
  const generateWeekDays = (startDate: Date) => {
    const days = [];
    const start = startOfWeek(startDate, { weekStartsOn: 1 }); // Start from Monday

    for (let i = 0; i < 7; i++) {
      days.push(addDays(start, i));
    }

    return days;
  };

  const weekDays = generateWeekDays(currentDate);

  // Navigation functions
  const goToPreviousWeek = () => setCurrentDate(subWeeks(currentDate, 1));
  const goToNextWeek = () => setCurrentDate(addWeeks(currentDate, 1));

  // Get meals for a specific day and meal type
  const getMealsForDayAndType = (date: Date, mealType: string) => {
    return meals.filter(
      (meal) =>
        format(meal.date, "yyyy-MM-dd") === format(date, "yyyy-MM-dd") &&
        meal.mealType === mealType,
    );
  };

  // Add a new meal
  const addMeal = (newMeal: Omit<Meal, "id">) => {
    const meal = {
      ...newMeal,
      id: Math.random().toString(36).substring(2, 9),
    };
    setMeals([...meals, meal]);
    setDialogOpen(false);
  };

  // Handle opening the add meal dialog
  const handleAddMeal = (
    date: Date,
    mealType: "breakfast" | "lunch" | "dinner",
  ) => {
    setSelectedDate(date);
    setSelectedMealType(mealType);
    setDialogOpen(true);
  };

  // Sample recent meals for the sidebar
  const recentMeals = [
    { id: "1", name: "Spaghetti Bolognese", type: "dinner" },
    { id: "2", name: "Avocado Toast", type: "breakfast" },
    { id: "3", name: "Chicken Caesar Salad", type: "lunch" },
    { id: "4", name: "Pancakes", type: "breakfast" },
    { id: "5", name: "Beef Stir Fry", type: "dinner" },
  ];

  // Sample meal suggestions
  const mealSuggestions = [
    { id: "6", name: "Vegetable Curry", type: "dinner" },
    { id: "7", name: "Smoothie Bowl", type: "breakfast" },
    { id: "8", name: "Tuna Sandwich", type: "lunch" },
    { id: "9", name: "Omelette", type: "breakfast" },
    { id: "10", name: "Lasagna", type: "dinner" },
  ];

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b">
        <div className="flex items-center gap-2">
          <Utensils className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Meal Planning</h1>
        </div>

        <div className="flex items-center gap-4">
          <Tabs
            value={view}
            onValueChange={(v) => setView(v as "weekly" | "monthly")}
          >
            <TabsList>
              <TabsTrigger value="weekly">Weekly View</TabsTrigger>
              <TabsTrigger value="monthly">Monthly View</TabsTrigger>
            </TabsList>
          </Tabs>

          <Button variant="outline" className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" />
            Shopping List
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Main Meal Planning Area */}
        <div className="flex-1 overflow-auto p-4">
          {/* Navigation */}
          <div className="flex justify-between items-center mb-6">
            <Button variant="outline" onClick={goToPreviousWeek}>
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous {view === "weekly" ? "Week" : "Month"}
            </Button>

            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span className="text-lg font-medium">
                {format(weekDays[0], "MMMM d")} -{" "}
                {format(weekDays[6], "MMMM d, yyyy")}
              </span>
            </div>

            <Button variant="outline" onClick={goToNextWeek}>
              Next {view === "weekly" ? "Week" : "Month"}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          {/* Weekly View */}
          {view === "weekly" && (
            <div className="grid grid-cols-7 gap-4">
              {weekDays.map((day, index) => (
                <div key={index} className="flex flex-col">
                  <div className="text-center p-2 bg-muted rounded-t-md">
                    <p className="font-medium">{format(day, "EEEE")}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(day, "MMM d")}
                    </p>
                  </div>

                  {/* Meal slots */}
                  <div className="flex-1 border rounded-b-md overflow-hidden">
                    {/* Breakfast */}
                    <div className="p-2 border-b bg-blue-50">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-blue-600">
                          Breakfast
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleAddMeal(day, "breakfast")}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      {getMealsForDayAndType(day, "breakfast").map((meal) => (
                        <div
                          key={meal.id}
                          className="text-xs p-1 bg-white rounded shadow-sm mb-1"
                        >
                          {meal.name}
                        </div>
                      ))}
                    </div>

                    {/* Lunch */}
                    <div className="p-2 border-b bg-green-50">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-green-600">
                          Lunch
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleAddMeal(day, "lunch")}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      {getMealsForDayAndType(day, "lunch").map((meal) => (
                        <div
                          key={meal.id}
                          className="text-xs p-1 bg-white rounded shadow-sm mb-1"
                        >
                          {meal.name}
                        </div>
                      ))}
                    </div>

                    {/* Dinner */}
                    <div className="p-2 bg-orange-50">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-medium text-orange-600">
                          Dinner
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleAddMeal(day, "dinner")}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      {getMealsForDayAndType(day, "dinner").map((meal) => (
                        <div
                          key={meal.id}
                          className="text-xs p-1 bg-white rounded shadow-sm mb-1"
                        >
                          {meal.name}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Monthly View - Placeholder */}
          {view === "monthly" && (
            <div className="border rounded-md p-6 text-center">
              <h3 className="text-xl font-medium mb-4">Monthly View</h3>
              <p className="text-muted-foreground">
                Monthly view is under development. Please use the weekly view
                for now.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="w-80 border-l bg-muted/20 p-4 overflow-auto">
          <div className="space-y-6">
            {/* Recent Meals */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Recent Meals</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48">
                  <div className="space-y-2">
                    {recentMeals.map((meal) => (
                      <div
                        key={meal.id}
                        className="flex items-center justify-between p-2 bg-background rounded-md hover:bg-accent cursor-pointer"
                      >
                        <span>{meal.name}</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-muted">
                          {meal.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Meal Suggestions */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48">
                  <div className="space-y-2">
                    {mealSuggestions.map((meal) => (
                      <div
                        key={meal.id}
                        className="flex items-center justify-between p-2 bg-background rounded-md hover:bg-accent cursor-pointer"
                      >
                        <span>{meal.name}</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-muted">
                          {meal.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button className="w-full" variant="outline">
                    Create New Recipe
                  </Button>
                  <Button className="w-full" variant="outline">
                    Generate Meal Plan
                  </Button>
                  <Button className="w-full" variant="outline">
                    Export to Shopping List
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Meal Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Meal</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get("name") as string;
              const description = formData.get("description") as string;
              const ingredients = formData.get("ingredients") as string;

              if (selectedDate && name) {
                addMeal({
                  name,
                  description,
                  ingredients: ingredients.split(",").map((i) => i.trim()),
                  date: selectedDate,
                  mealType: selectedMealType,
                });
              }
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Meal Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter meal name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Brief description or notes"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ingredients">Ingredients (comma separated)</Label>
              <Textarea
                id="ingredients"
                name="ingredients"
                placeholder="e.g. Pasta, Tomato Sauce, Cheese"
              />
            </div>

            <div className="flex justify-between pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Add to Plan</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MealPlanner;
