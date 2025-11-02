"use client";

import { useState, useMemo, useEffect } from "react";
import { format, getDay } from "date-fns";
import {
  Calendar as CalendarIcon,
  PlusCircle,
  Trash2,
  Clipboard,
  ClipboardCheck,
  Building,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";

type Attendee = {
  id: number;
  name: string;
  count: number;
};

// Function to create 15 initial empty attendee rows
const createInitialAttendees = (): Attendee[] => {
  return Array.from({ length: 15 }, (_, i) => ({
    id: Date.now() + i,
    name: "",
    count: 1,
  }));
};

export default function MeetingForm() {
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  // State initialization with defaults
  const [congregationName, setCongregationName] = useState("");
  // Default meeting mode is now 'zoom'
  const [meetingMode, setMeetingMode] = useState<"zoom" | "hall">("zoom");
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [knownNames, setKnownNames] = useState<string[]>([]);
  const [date, setDate] = useState<Date>(new Date());

  const [generatedMessage, setGeneratedMessage] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  // This effect runs once on the client to load data from localStorage
  useEffect(() => {
    try {
      // Load Congregation Name
      const storedCongregation = localStorage.getItem("congregationName");
      if (storedCongregation) {
        setCongregationName(JSON.parse(storedCongregation));
      }

      // Load Meeting Mode - Ensure it's valid or default to 'zoom'
      const storedMode = localStorage.getItem("meetingMode");
      let parsedMode: "zoom" | "hall" = "zoom"; // Default value
      if (storedMode) {
        try {
          const tempMode = JSON.parse(storedMode);
          // Validate the parsed value
          if (tempMode === 'zoom' || tempMode === 'hall') {
            parsedMode = tempMode;
          }
        } catch (parseError) {
          console.error("Failed to parse meetingMode from localStorage", parseError);
          // If parsing fails, stick with the default 'zoom'
        }
      }
      setMeetingMode(parsedMode); // Set the validated or default mode

      // Load Attendees - Ensure we have 15 rows if none are stored or if they are invalid
      const storedAttendees = localStorage.getItem("attendees");
      let parsedAttendees: Attendee[] = [];
      if (storedAttendees) {
        try {
          const tempAttendees = JSON.parse(storedAttendees);
          // Validate the parsed data: must be an array and have at least one item
          if (Array.isArray(tempAttendees) && tempAttendees.length > 0) {
            parsedAttendees = tempAttendees;
          }
        } catch (parseError) {
          console.error("Failed to parse attendees from localStorage", parseError);
          // If parsing fails, fall back to creating 15 rows
        }
      }
      // If parsedAttendees is still empty or invalid, create 15 initial rows
      if (!parsedAttendees || parsedAttendees.length === 0) {
        parsedAttendees = createInitialAttendees();
      }
      setAttendees(parsedAttendees);

      // Load Known Names
      const storedKnownNames = localStorage.getItem("knownNames");
      if (storedKnownNames) {
        setKnownNames(JSON.parse(storedKnownNames));
      }

    } catch (error) {
      console.error("General error loading from localStorage", error);
      // As a final fallback, set the defaults explicitly
      setMeetingMode('zoom');
      setAttendees(createInitialAttendees());
    }

    setIsClient(true);
  }, []); // Empty dependency array ensures this runs only once on mount

  // Effects to save state changes to localStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("congregationName", JSON.stringify(congregationName));
    }
  }, [congregationName, isClient]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("meetingMode", JSON.stringify(meetingMode));
    }
  }, [meetingMode, isClient]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("attendees", JSON.stringify(attendees));
    }
  }, [attendees, isClient]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("knownNames", JSON.stringify(knownNames));
    }
  }, [knownNames, isClient]);


  const meetingType = useMemo(() => {
    const day = getDay(date);
    return day === 0 || day === 6 ? "Weekend" : "Midweek";
  }, [date]);

  const totalAttendance = useMemo(() => {
    return attendees.reduce((total, p) => total + Number(p.count || 0), 0);
  }, [attendees]);

  const handleAddRow = () => {
    setAttendees([...attendees, { id: Date.now(), name: "", count: 1 }]);
  };

  const handleRemoveRow = (id: number) => {
    setAttendees(attendees.filter((p) => p.id !== id));
  };

  const handleAttendeeChange = (
    id: number,
    field: "name" | "count",
    value: string | number
  ) => {
    setAttendees(
      attendees.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const handleNameBlur = (name: string) => {
    if (name && !knownNames.includes(name)) {
      setKnownNames([...knownNames, name].sort());
    }
  };

  const generateMessage = () => {
    const dateString = format(date, "EEEE, d MMM yyyy");
    const modeEmoji = meetingMode === 'hall' ? '⛪️' : '💻';
    const modeText = meetingMode === 'hall' ? 'Kingdom Hall' : 'Zoom';
    const meetingEmoji = meetingType === 'Weekend' ? '🕊️' : '📖';

    let message = `*${congregationName}*\n`;
    message += `${meetingEmoji} ${meetingType} Meeting - ${dateString}\n`;
    message += `${modeEmoji} ${modeText} Attendance\n\n`;
    message += `*Total Attendance: ${totalAttendance}* 👥\n\n`;

    const filledAttendees = attendees.filter(p => p.name.trim() !== '' && p.count > 0);

    if (filledAttendees.length > 0) {
      message += `_Breakdown:_\n`;
      filledAttendees.forEach(p => {
        message += `- ${p.name}: ${p.count}\n`;
      });
    }

    setGeneratedMessage(message);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedMessage);
    setIsCopied(true);
    toast({
      title: "Success!",
      description: "Message copied to clipboard.",
    });
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (!isClient) {
    // Render nothing or a loading skeleton on the server to prevent hydration errors
    return null;
  }

  return (
    <div className="w-full max-w-3xl space-y-8">
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">MeetingMate</CardTitle>
          <CardDescription>
            Attendance Reporting Made Easy
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <datalist id="known-names">
            {knownNames.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="congregation">Congregation Name</Label>
              <Input
                id="congregation"
                placeholder="e.g., Northwood Congregation"
                value={congregationName}
                onChange={(e) => setCongregationName(e.target.value)}
                className="text-base"
              />
            </div>
            <div className="space-y-2">
              <Label>Meeting Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal text-base h-11",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(d) => setDate(d || new Date())}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Meeting Type</Label>
              <Input value={meetingType} disabled className="text-base" />
            </div>
            <div className="space-y-2">
              <Label>Meeting Mode</Label>
              <RadioGroup
                value={meetingMode}
                onValueChange={setMeetingMode}
                className="flex items-center space-x-4 pt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="zoom" id="zoom" />
                  <Label htmlFor="zoom" className="flex items-center gap-2 text-base">
                    <Video className="h-5 w-5" /> Zoom
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="hall" id="hall" />
                  <Label htmlFor="hall" className="flex items-center gap-2 text-base">
                    <Building className="h-5 w-5" /> Kingdom Hall
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div>
            <Label className="text-lg font-medium">Attendance</Label>
            <div className="mt-2 rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[10%]">S. No.</TableHead>
                    <TableHead className="w-[50%]">Name</TableHead>
                    <TableHead>Count</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendees.map((person, index) => (
                    <TableRow key={person.id}>
                      <TableCell className="font-medium">{index + 1}</TableCell>
                      <TableCell>
                        <Input
                          placeholder="Family name or individual"
                          value={person.name}
                          onChange={(e) =>
                            handleAttendeeChange(person.id, "name", e.target.value)
                          }
                          onBlur={(e) => handleNameBlur(e.target.value)}
                          list="known-names"
                          className="text-base"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="1"
                          value={person.count}
                          onChange={(e) =>
                            handleAttendeeChange(person.id, "count", Number(e.target.value))
                          }
                          className="w-24 text-base"
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveRow(person.id)}
                          disabled={attendees.length <= 1}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Button onClick={handleAddRow} variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Row
              </Button>
              <div className="text-right font-bold text-lg">
                Total: {totalAttendance}
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch space-y-4">
          <Button onClick={generateMessage} size="lg" className="text-base">
            <WhatsappIcon className="mr-2 h-5 w-5" />
            Generate WhatsApp Message
          </Button>
        </CardFooter>
      </Card>

      {generatedMessage && (
        <Card className="w-full shadow-lg transition-all animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-headline">Generated Message</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              readOnly
              value={generatedMessage}
              className="h-48 text-base whitespace-pre-wrap"
            />
          </CardContent>
          <CardFooter>
            <Button onClick={copyToClipboard} className="w-full">
              {isCopied ? (
                <ClipboardCheck className="mr-2 h-4 w-4" />
              ) : (
                <Clipboard className="mr-2 h-4 w-4" />
              )}
              {isCopied ? "Copied!" : "Copy to Clipboard"}
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}

    