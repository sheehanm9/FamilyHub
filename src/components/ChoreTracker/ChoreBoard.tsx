import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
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
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, PlusCircle, Star, Trophy } from "lucide-react";

interface FamilyMember {
  id: string;
  name: string;
  avatar: string;
  points: number;
  isChild: boolean;
}

interface Chore {
  id: string;
  title: string;
  description: string;
  points: number;
  assignedTo: string;
  dueDate: string;
  completed: boolean;
  recurring: boolean;
  frequency?: string;
}

const ChoreBoard = () => {
  // Mock data for family members
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    {
      id: "1",
      name: "Emma",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
      points: 45,
      isChild: true,
    },
    {
      id: "2",
      name: "Jack",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack",
      points: 30,
      isChild: true,
    },
    {
      id: "3",
      name: "Mom",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mom",
      points: 0,
      isChild: false,
    },
    {
      id: "4",
      name: "Dad",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dad",
      points: 0,
      isChild: false,
    },
  ]);

  // Mock data for chores
  const [chores, setChores] = useState<Chore[]>([
    {
      id: "1",
      title: "Make Bed",
      description: "Make your bed neatly every morning",
      points: 5,
      assignedTo: "1",
      dueDate: "2023-06-15",
      completed: false,
      recurring: true,
      frequency: "daily",
    },
    {
      id: "2",
      title: "Feed Dog",
      description: "Feed Buddy in the morning and evening",
      points: 10,
      assignedTo: "2",
      dueDate: "2023-06-15",
      completed: true,
      recurring: true,
      frequency: "daily",
    },
    {
      id: "3",
      title: "Clean Room",
      description: "Tidy up toys and clothes",
      points: 15,
      assignedTo: "1",
      dueDate: "2023-06-18",
      completed: false,
      recurring: true,
      frequency: "weekly",
    },
    {
      id: "4",
      title: "Take Out Trash",
      description: "Empty all trash bins and take to curb",
      points: 10,
      assignedTo: "2",
      dueDate: "2023-06-16",
      completed: false,
      recurring: true,
      frequency: "weekly",
    },
  ]);

  const [newChore, setNewChore] = useState<Partial<Chore>>({
    title: "",
    description: "",
    points: 5,
    assignedTo: "",
    dueDate: "",
    completed: false,
    recurring: false,
  });

  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCompleteChore = (choreId: string) => {
    setChores(
      chores.map((chore) => {
        if (chore.id === choreId) {
          // Find the family member and add points
          setFamilyMembers(
            familyMembers.map((member) => {
              if (member.id === chore.assignedTo) {
                return { ...member, points: member.points + chore.points };
              }
              return member;
            }),
          );

          return { ...chore, completed: true };
        }
        return chore;
      }),
    );
  };

  const handleAddChore = () => {
    if (newChore.title && newChore.assignedTo && newChore.dueDate) {
      const choreToAdd = {
        ...newChore,
        id: `${chores.length + 1}`,
        points: newChore.points || 5,
        completed: false,
      } as Chore;

      setChores([...chores, choreToAdd]);
      setNewChore({
        title: "",
        description: "",
        points: 5,
        assignedTo: "",
        dueDate: "",
        completed: false,
        recurring: false,
      });
      setDialogOpen(false);
    }
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-purple-700">
          Family Chore Board
        </h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-500 hover:bg-green-600">
              <PlusCircle className="mr-2 h-4 w-4" /> Add New Chore
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Chore</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Chore Title</Label>
                <Input
                  id="title"
                  value={newChore.title}
                  onChange={(e) =>
                    setNewChore({ ...newChore, title: e.target.value })
                  }
                  placeholder="Enter chore title"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={newChore.description}
                  onChange={(e) =>
                    setNewChore({ ...newChore, description: e.target.value })
                  }
                  placeholder="Enter description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="points">Points</Label>
                  <Input
                    id="points"
                    type="number"
                    value={newChore.points}
                    onChange={(e) =>
                      setNewChore({
                        ...newChore,
                        points: parseInt(e.target.value),
                      })
                    }
                    min={1}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newChore.dueDate}
                    onChange={(e) =>
                      setNewChore({ ...newChore, dueDate: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="assignedTo">Assign To</Label>
                <Select
                  onValueChange={(value) =>
                    setNewChore({ ...newChore, assignedTo: value })
                  }
                  value={newChore.assignedTo}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select family member" />
                  </SelectTrigger>
                  <SelectContent>
                    {familyMembers.map((member) => (
                      <SelectItem key={member.id} value={member.id}>
                        {member.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="recurring"
                  checked={newChore.recurring}
                  onChange={(e) =>
                    setNewChore({ ...newChore, recurring: e.target.checked })
                  }
                  className="rounded border-gray-300"
                />
                <Label htmlFor="recurring">Recurring Chore</Label>
              </div>
              {newChore.recurring && (
                <div className="grid gap-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select
                    onValueChange={(value) =>
                      setNewChore({ ...newChore, frequency: value })
                    }
                    value={newChore.frequency}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <div className="flex justify-end">
              <Button onClick={handleAddChore}>Add Chore</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {familyMembers.map((member) => (
          <Card
            key={member.id}
            className={`overflow-hidden ${member.isChild ? "border-t-4 border-t-blue-500" : "border-t-4 border-t-gray-500"}`}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center space-x-4">
                <Avatar className="h-12 w-12 border-2 border-blue-200">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  {member.isChild && (
                    <div className="flex items-center mt-1">
                      <Star
                        className="h-4 w-4 text-yellow-500 mr-1"
                        fill="#EAB308"
                      />
                      <span className="text-sm font-medium">
                        {member.points} points
                      </span>
                    </div>
                  )}
                </div>
              </div>
              {member.isChild && (
                <Badge className="bg-blue-500">
                  <Trophy className="h-3 w-3 mr-1" /> Rewards
                </Badge>
              )}
            </CardHeader>
            <CardContent>
              {member.isChild && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress to next reward</span>
                    <span>{member.points}/50 points</span>
                  </div>
                  <Progress value={(member.points % 50) * 2} className="h-2" />
                </div>
              )}
              <div className="mt-4">
                <h4 className="text-sm font-medium mb-2">Assigned Chores</h4>
                <div className="space-y-2">
                  {chores
                    .filter((chore) => chore.assignedTo === member.id)
                    .map((chore) => (
                      <div
                        key={chore.id}
                        className={`p-2 rounded-md flex justify-between items-center ${chore.completed ? "bg-green-100" : "bg-white border"}`}
                      >
                        <div className="flex items-center">
                          <div
                            className={`${chore.completed ? "line-through text-gray-500" : ""}`}
                          >
                            <div className="font-medium">{chore.title}</div>
                            <div className="text-xs text-gray-500">
                              {chore.dueDate}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="bg-yellow-50">
                            <Star
                              className="h-3 w-3 text-yellow-500 mr-1"
                              fill="#EAB308"
                            />
                            {chore.points}
                          </Badge>
                          {!chore.completed && member.isChild && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 border-green-500 text-green-500 hover:bg-green-50"
                              onClick={() => handleCompleteChore(chore.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" /> Done
                            </Button>
                          )}
                          {chore.completed && (
                            <CheckCircle
                              className="h-5 w-5 text-green-500"
                              fill="#22C55E"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  {chores.filter((chore) => chore.assignedTo === member.id)
                    .length === 0 && (
                    <div className="text-sm text-gray-500 italic">
                      No chores assigned
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Chores</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {chores.map((chore) => (
                  <ChoreCard
                    key={chore.id}
                    chore={chore}
                    familyMember={
                      familyMembers.find((m) => m.id === chore.assignedTo)!
                    }
                    onComplete={handleCompleteChore}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {chores
                  .filter((chore) => chore.completed)
                  .map((chore) => (
                    <ChoreCard
                      key={chore.id}
                      chore={chore}
                      familyMember={
                        familyMembers.find((m) => m.id === chore.assignedTo)!
                      }
                      onComplete={handleCompleteChore}
                    />
                  ))}
              </div>
              {chores.filter((chore) => chore.completed).length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No completed chores yet
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {chores
                  .filter((chore) => !chore.completed)
                  .map((chore) => (
                    <ChoreCard
                      key={chore.id}
                      chore={chore}
                      familyMember={
                        familyMembers.find((m) => m.id === chore.assignedTo)!
                      }
                      onComplete={handleCompleteChore}
                    />
                  ))}
              </div>
              {chores.filter((chore) => !chore.completed).length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  All chores completed! Great job!
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

interface ChoreCardProps {
  chore: Chore;
  familyMember: FamilyMember;
  onComplete: (choreId: string) => void;
}

const ChoreCard = ({ chore, familyMember, onComplete }: ChoreCardProps) => {
  return (
    <Card className={`overflow-hidden ${chore.completed ? "bg-green-50" : ""}`}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3
              className={`font-medium ${chore.completed ? "line-through text-gray-500" : ""}`}
            >
              {chore.title}
            </h3>
            <p className="text-sm text-gray-500">{chore.description}</p>
          </div>
          <Badge variant="outline" className="bg-yellow-50">
            <Star className="h-3 w-3 text-yellow-500 mr-1" fill="#EAB308" />
            {chore.points}
          </Badge>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Avatar className="h-6 w-6 mr-2">
              <AvatarImage src={familyMember.avatar} alt={familyMember.name} />
              <AvatarFallback>{familyMember.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-xs">{familyMember.name}</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500">Due: {chore.dueDate}</span>
            {chore.recurring && (
              <Badge variant="outline" className="text-xs">
                {chore.frequency}
              </Badge>
            )}
          </div>
        </div>

        {!chore.completed && familyMember.isChild && (
          <Button
            className="w-full mt-3 bg-green-500 hover:bg-green-600"
            size="sm"
            onClick={() => onComplete(chore.id)}
          >
            <CheckCircle className="h-4 w-4 mr-2" /> Mark Complete
          </Button>
        )}

        {chore.completed && (
          <div className="flex items-center justify-center w-full mt-3 py-1 bg-green-100 text-green-700 rounded-md">
            <CheckCircle className="h-4 w-4 mr-2" /> Completed
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ChoreBoard;
