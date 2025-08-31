import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PlusIcon, BellIcon, SettingsIcon } from "lucide-react";
import FeatureCard from "./Dashboard/FeatureCard";

const Home = () => {
  // Mock family data
  const family = [
    {
      id: 1,
      name: "Mom",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mom",
    },
    {
      id: 2,
      name: "Dad",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dad",
    },
    {
      id: 3,
      name: "Emma",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
    },
    {
      id: 4,
      name: "Jack",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jack",
    },
  ];

  // Mock calendar events
  const calendarEvents = [
    { id: 1, title: "Soccer Practice", time: "3:30 PM", color: "bg-green-500" },
    {
      id: 2,
      title: "Dentist Appointment",
      time: "10:00 AM",
      color: "bg-blue-500",
    },
    { id: 3, title: "Family Dinner", time: "6:00 PM", color: "bg-purple-500" },
  ];

  // Mock meal plan
  const mealPlan = [
    { id: 1, day: "Monday", meal: "Spaghetti Bolognese" },
    { id: 2, day: "Tuesday", meal: "Tacos" },
    { id: 3, day: "Wednesday", meal: "Roast Chicken" },
  ];

  // Mock chores
  const chores = [
    {
      id: 1,
      task: "Clean Room",
      assignee: "Emma",
      points: 5,
      completed: false,
    },
    {
      id: 2,
      task: "Take Out Trash",
      assignee: "Jack",
      points: 3,
      completed: true,
    },
    { id: 3, task: "Set Table", assignee: "Emma", points: 2, completed: false },
  ];

  // Mock projects
  const projects = [
    { id: 1, title: "Backyard Cleanup", progress: 60 },
    { id: 2, title: "Garage Organization", progress: 25 },
    { id: 3, title: "Holiday Planning", progress: 10 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Family Dashboard
          </h1>
          <p className="text-slate-500">Welcome back, Smith Family!</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Family avatars */}
          <div className="flex -space-x-2">
            {family.map((member) => (
              <Avatar key={member.id} className="border-2 border-white">
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback>{member.name[0]}</AvatarFallback>
              </Avatar>
            ))}
          </div>

          {/* Action buttons */}
          <Button size="icon" variant="outline">
            <BellIcon className="h-5 w-5" />
          </Button>
          <Button size="icon" variant="outline">
            <SettingsIcon className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main content - Grid of feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Calendar Card */}
        <FeatureCard
          title="Family Calendar"
          icon="calendar"
          color="bg-blue-500"
          route="/calendar"
        >
          <div className="space-y-3">
            <h3 className="font-medium text-slate-700">Today's Events</h3>
            <div className="space-y-2">
              {calendarEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${event.color}`}></div>
                  <span className="font-medium">{event.time}</span>
                  <span className="text-slate-600">{event.title}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="mt-2">
              <PlusIcon className="h-4 w-4 mr-1" /> Add Event
            </Button>
          </div>
        </FeatureCard>

        {/* Meal Planning Card */}
        <FeatureCard
          title="Meal Planning"
          icon="meal"
          color="bg-orange-500"
          route="/meals"
        >
          <div className="space-y-3">
            <h3 className="font-medium text-slate-700">This Week's Meals</h3>
            <div className="space-y-2">
              {mealPlan.map((meal) => (
                <div key={meal.id} className="flex justify-between">
                  <span className="font-medium text-slate-700">{meal.day}</span>
                  <span className="text-slate-600">{meal.meal}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4">
              <Button variant="outline" size="sm">
                <PlusIcon className="h-4 w-4 mr-1" /> Add Meal
              </Button>
              <Button variant="secondary" size="sm">
                Shopping List
              </Button>
            </div>
          </div>
        </FeatureCard>

        {/* Chore Tracker Card */}
        <FeatureCard
          title="Chore Tracker"
          icon="chore"
          color="bg-green-500"
          route="/chores"
        >
          <div className="space-y-3">
            <h3 className="font-medium text-slate-700">Assigned Chores</h3>
            <div className="space-y-2">
              {chores.map((chore) => (
                <div
                  key={chore.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={chore.completed}
                      readOnly
                      className="rounded border-gray-300 text-green-500 focus:ring-green-500"
                    />
                    <span
                      className={
                        chore.completed
                          ? "line-through text-slate-400"
                          : "text-slate-700"
                      }
                    >
                      {chore.task}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chore.assignee.toLowerCase()}`}
                      />
                      <AvatarFallback>{chore.assignee[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-slate-500">
                      {chore.points} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="mt-2">
              <PlusIcon className="h-4 w-4 mr-1" /> Add Chore
            </Button>
          </div>
        </FeatureCard>

        {/* Project Manager Card */}
        <FeatureCard
          title="Project Manager"
          icon="project"
          color="bg-purple-500"
          route="/projects"
        >
          <div className="space-y-3">
            <h3 className="font-medium text-slate-700">Family Projects</h3>
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-700">
                      {project.title}
                    </span>
                    <span className="text-sm text-slate-500">
                      {project.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="mt-2">
              <PlusIcon className="h-4 w-4 mr-1" /> New Project
            </Button>
          </div>
        </FeatureCard>
      </div>
    </div>
  );
};

export default Home;
