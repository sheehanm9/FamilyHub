import React, { useState } from "react";
import {
  format,
  addDays,
  subDays,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
} from "lucide-react";
import { motion } from "framer-motion";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

interface Event {
  id: string;
  title: string;
  date: Date;
  startTime: string;
  endTime: string;
  color: string;
  description?: string;
  location?: string;
  syncWithGoogle?: boolean;
}

const CalendarView = ({ events = [] }: { events?: Event[] }) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [view, setView] = useState<"day" | "week" | "month">("week");
  const [isAddEventDialogOpen, setIsAddEventDialogOpen] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<Event>>({
    title: "",
    date: new Date(),
    startTime: "09:00",
    endTime: "10:00",
    color: "#4f46e5",
    syncWithGoogle: false,
  });

  // Mock events if none provided
  const mockEvents: Event[] =
    events.length > 0
      ? events
      : [
          {
            id: "1",
            title: "School Drop-off",
            date: new Date(),
            startTime: "08:30",
            endTime: "09:00",
            color: "#4f46e5",
            location: "School",
          },
          {
            id: "2",
            title: "Soccer Practice",
            date: addDays(new Date(), 1),
            startTime: "16:00",
            endTime: "17:30",
            color: "#10b981",
            location: "Sports Field",
          },
          {
            id: "3",
            title: "Dentist Appointment",
            date: addDays(new Date(), 2),
            startTime: "14:00",
            endTime: "15:00",
            color: "#ef4444",
            description: "Regular checkup",
            location: "Dental Clinic",
          },
        ];

  const handlePrevious = () => {
    if (view === "day") {
      setSelectedDate(subDays(selectedDate, 1));
    } else if (view === "week") {
      setSelectedDate(subDays(selectedDate, 7));
    } else {
      setSelectedDate(subMonths(selectedDate, 1));
    }
  };

  const handleNext = () => {
    if (view === "day") {
      setSelectedDate(addDays(selectedDate, 1));
    } else if (view === "week") {
      setSelectedDate(addDays(selectedDate, 7));
    } else {
      setSelectedDate(addMonths(selectedDate, 1));
    }
  };

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  const handleAddEvent = () => {
    // In a real app, this would save the event to a database
    console.log("Adding event:", newEvent);
    setIsAddEventDialogOpen(false);
    setNewEvent({
      title: "",
      date: new Date(),
      startTime: "09:00",
      endTime: "10:00",
      color: "#4f46e5",
      syncWithGoogle: false,
    });
  };

  const renderDayView = () => {
    const hoursOfDay = Array.from({ length: 14 }, (_, i) => i + 7); // 7am to 8pm
    const dayEvents = mockEvents.filter((event) =>
      isSameDay(event.date, selectedDate),
    );

    return (
      <div className="bg-white rounded-lg shadow overflow-hidden h-[700px] overflow-y-auto">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-semibold">
            {format(selectedDate, "EEEE, MMMM d, yyyy")}
          </h2>
        </div>
        <div className="relative">
          {hoursOfDay.map((hour) => (
            <div key={hour} className="flex border-b border-gray-100">
              <div className="w-20 py-2 px-2 text-right text-sm text-gray-500 border-r border-gray-200">
                {hour % 12 === 0 ? 12 : hour % 12}
                {hour < 12 ? "am" : "pm"}
              </div>
              <div className="flex-1 h-16 relative"></div>
            </div>
          ))}

          {dayEvents.map((event) => {
            const startHour = parseInt(event.startTime.split(":")[0]);
            const startMinute = parseInt(event.startTime.split(":")[1]);
            const top = (startHour - 7) * 64 + (startMinute / 60) * 64;

            const endHour = parseInt(event.endTime.split(":")[0]);
            const endMinute = parseInt(event.endTime.split(":")[1]);
            const duration =
              ((endHour - startHour) * 60 + (endMinute - startMinute)) / 60;
            const height = duration * 64;

            return (
              <div
                key={event.id}
                className="absolute left-20 right-4 rounded-md p-2 overflow-hidden text-white"
                style={{
                  top: `${top}px`,
                  height: `${height}px`,
                  backgroundColor: event.color,
                }}
              >
                <div className="font-medium">{event.title}</div>
                <div className="text-xs opacity-90">
                  {event.startTime} - {event.endTime}
                </div>
                {event.location && (
                  <div className="text-xs mt-1 opacity-90">
                    {event.location}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const startDate = startOfWeek(selectedDate, { weekStartsOn: 1 }); // Monday
    const endDate = endOfWeek(selectedDate, { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: startDate, end: endDate });

    return (
      <div className="bg-white rounded-lg shadow overflow-hidden h-[700px]">
        <div className="grid grid-cols-7 border-b border-gray-200">
          {days.map((day) => (
            <div
              key={day.toString()}
              className={`p-2 text-center ${isSameDay(day, new Date()) ? "bg-blue-50" : ""}`}
            >
              <div className="font-medium">{format(day, "EEE")}</div>
              <div
                className={`text-2xl ${isSameDay(day, new Date()) ? "text-blue-600 font-bold" : ""}`}
              >
                {format(day, "d")}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 h-full overflow-y-auto">
          {days.map((day) => {
            const dayEvents = mockEvents.filter((event) =>
              isSameDay(event.date, day),
            );

            return (
              <div
                key={day.toString()}
                className="min-h-[600px] border-r border-gray-100 p-1"
              >
                {dayEvents.map((event) => (
                  <div
                    key={event.id}
                    className="mb-1 p-1 rounded text-sm overflow-hidden"
                    style={{ backgroundColor: event.color }}
                  >
                    <div className="font-medium text-white truncate">
                      {event.title}
                    </div>
                    <div className="text-xs text-white opacity-90">
                      {event.startTime} - {event.endTime}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMonthView = () => {
    const startDate = startOfMonth(selectedDate);
    const endDate = endOfMonth(selectedDate);
    const firstDay = startOfWeek(startDate, { weekStartsOn: 1 });
    const lastDay = endOfWeek(endDate, { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: firstDay, end: lastDay });

    return (
      <div className="bg-white rounded-lg shadow overflow-hidden h-[700px]">
        <div className="grid grid-cols-7 border-b border-gray-200">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <div key={day} className="p-2 text-center font-medium">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 h-full overflow-y-auto">
          {days.map((day) => {
            const dayEvents = mockEvents.filter((event) =>
              isSameDay(event.date, day),
            );
            const isCurrentMonth = isSameMonth(day, selectedDate);

            return (
              <div
                key={day.toString()}
                className={`min-h-[100px] border border-gray-100 p-1 ${!isCurrentMonth ? "bg-gray-50" : ""} ${isSameDay(day, new Date()) ? "bg-blue-50" : ""}`}
              >
                <div
                  className={`text-right ${!isCurrentMonth ? "text-gray-400" : ""} ${isSameDay(day, new Date()) ? "font-bold text-blue-600" : ""}`}
                >
                  {format(day, "d")}
                </div>

                <div className="mt-1">
                  {dayEvents.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      className="mb-1 p-1 rounded text-xs text-white truncate"
                      style={{ backgroundColor: event.color }}
                    >
                      {event.title}
                    </div>
                  ))}

                  {dayEvents.length > 3 && (
                    <div className="text-xs text-gray-500">
                      +{dayEvents.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-background p-6 h-full">
      <Card className="w-full h-full">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-2xl font-bold">Family Calendar</CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handlePrevious}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleToday}>
              Today
            </Button>
            <Button variant="outline" size="sm" onClick={handleNext}>
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="ml-4">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  {format(selectedDate, "MMM yyyy")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Dialog
              open={isAddEventDialogOpen}
              onOpenChange={setIsAddEventDialogOpen}
            >
              <DialogTrigger asChild>
                <Button size="sm" className="ml-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Event
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Event</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Event Title</Label>
                    <Input
                      id="title"
                      value={newEvent.title}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, title: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label>Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {newEvent.date
                            ? format(newEvent.date, "PPP")
                            : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={newEvent.date}
                          onSelect={(date) =>
                            date && setNewEvent({ ...newEvent, date })
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="startTime">Start Time</Label>
                      <Input
                        id="startTime"
                        type="time"
                        value={newEvent.startTime}
                        onChange={(e) =>
                          setNewEvent({
                            ...newEvent,
                            startTime: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="endTime">End Time</Label>
                      <Input
                        id="endTime"
                        type="time"
                        value={newEvent.endTime}
                        onChange={(e) =>
                          setNewEvent({ ...newEvent, endTime: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="location">Location (Optional)</Label>
                    <Input
                      id="location"
                      value={newEvent.location || ""}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, location: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="color">Color</Label>
                    <Select
                      value={newEvent.color}
                      onValueChange={(value) =>
                        setNewEvent({ ...newEvent, color: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a color" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="#4f46e5">Blue</SelectItem>
                        <SelectItem value="#10b981">Green</SelectItem>
                        <SelectItem value="#ef4444">Red</SelectItem>
                        <SelectItem value="#f59e0b">Yellow</SelectItem>
                        <SelectItem value="#8b5cf6">Purple</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="syncWithGoogle"
                      checked={newEvent.syncWithGoogle}
                      onChange={(e) =>
                        setNewEvent({
                          ...newEvent,
                          syncWithGoogle: e.target.checked,
                        })
                      }
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <Label
                      htmlFor="syncWithGoogle"
                      className="cursor-pointer flex items-center"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Sync with Google Calendar
                    </Label>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleAddEvent}>Add Event</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs
            defaultValue="week"
            value={view}
            onValueChange={(v) => setView(v as "day" | "week" | "month")}
          >
            <TabsList className="mb-4">
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>

            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="day" className="m-0">
                {renderDayView()}
              </TabsContent>

              <TabsContent value="week" className="m-0">
                {renderWeekView()}
              </TabsContent>

              <TabsContent value="month" className="m-0">
                {renderMonthView()}
              </TabsContent>
            </motion.div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default CalendarView;
