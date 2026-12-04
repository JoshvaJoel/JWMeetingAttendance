"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { format, getDay, parseISO } from "date-fns";
import { useSearchParams } from "next/navigation";
import {
  Calendar as CalendarIcon,
  PlusCircle,
  Trash2,
  Copy,
  ClipboardCheck,
  Building,
  Video,
  Users,
  Sun,
  Moon,
  BookUser,
  ArrowDownAZ,
  ArrowUpAZ,
  ArrowUp,
  ArrowDown,
  ArrowDownUp,
  Info,
  Github,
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
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import InstallPwaButton from "./install-pwa-button";
import { Separator } from "./ui/separator";

type Attendee = {
  id: number;
  name: string;
  count: number;
};

const createInitialAttendees = (): Attendee[] => {
  return Array.from({ length: 5 }, (_, i) => ({
    id: Date.now() + i,
    name: "",
    count: 0,
  }));
};

type MeetingMode = "hall" | "zoom" | "hall_zoom";
type MeetingType = "Midweek" | "Weekend";
type Theme = "light" | "dark";
type MessageSection = "total" | "list" | "publishers";

const sectionLabels: Record<MessageSection, string> = {
  total: "Total Attendance",
  list: "Attendance List",
  publishers: "Publisher Report",
};

export default function MeetingForm() {
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const [congregationName, setCongregationName] = useState("");
  const [meetingMode, setMeetingMode] = useState<MeetingMode>("hall");
  const [attendees, setAttendees] = useState<Attendee[]>(
    createInitialAttendees()
  );
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [hallAttendance, setHallAttendance] = useState<number>(0);
  const [zoomAttendance, setZoomAttendance] = useState<number>(0);
  const [theme, setTheme] = useState<Theme>("light");
  
  const [meetingType, setMeetingType] = useState<MeetingType>("Midweek");
  const [includePublisherStats, setIncludePublisherStats] = useState(false);
  const [publishersPresent, setPublishersPresent] = useState<number>(0);
  const [publishersAbsent, setPublishersAbsent] = useState<number>(0);

  const [generatedMessage, setGeneratedMessage] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [sectionOrder, setSectionOrder] = useState<MessageSection[]>(['total', 'list', 'publishers']);
  const [showRearrange, setShowRearrange] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const zoomTableTotal = useMemo(() => {
    return attendees.reduce((total, p) => total + Number(p.count || 0), 0);
  }, [attendees]);

  const totalAttendance = useMemo(() => {
    if (meetingMode === "hall") {
      return hallAttendance;
    }
    if (meetingMode === "hall_zoom") {
      return zoomAttendance + hallAttendance;
    }
    return zoomTableTotal;
  }, [meetingMode, hallAttendance, zoomTableTotal, zoomAttendance]);

  useEffect(() => {
    setIsClient(true);
    
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem("theme") as Theme | null;
      if (savedTheme) {
        setTheme(savedTheme);
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
        }
      }

      const congParam = searchParams.get('cong') || searchParams.get('congregation');
      const dateParam = searchParams.get('date');
      const hallParam = searchParams.get('hall');
      const zoomParam = searchParams.get('zoom');
      const modeParam = searchParams.get('mode');
      const typeParam = searchParams.get('type');

      if (congParam) setCongregationName(congParam);
      
      if (dateParam) {
        try {
          const parsedDate = parseISO(dateParam);
          if (!isNaN(parsedDate.getTime())) {
            setDate(parsedDate);
            const day = getDay(parsedDate);
            setMeetingType(day === 0 || day === 6 ? "Weekend" : "Midweek");
          }
        } catch (e) {
          console.error("Invalid date parameter", e);
        }
      } else {
        const today = new Date();
        setDate(today);
        const day = getDay(today);
        setMeetingType(day === 0 || day === 6 ? "Weekend" : "Midweek");
      }

      if (hallParam) setHallAttendance(Number(hallParam));
      if (zoomParam) setZoomAttendance(Number(zoomParam));
      
      if (modeParam && ["hall", "zoom", "hall_zoom"].includes(modeParam)) {
        setMeetingMode(modeParam as MeetingMode);
      } else {
        setMeetingMode("hall");
      }

      if (typeParam && ["Midweek", "Weekend"].includes(typeParam)) {
        setMeetingType(typeParam as MeetingType);
      }
    }
  }, [searchParams]);

  const totalPublishers = useMemo(() => {
    return (publishersPresent || 0) + (publishersAbsent || 0);
  }, [publishersPresent, publishersAbsent]);
  
  useEffect(() => {
    const generateMessage = () => {
      const dateString = date ? format(date, "EEEE, d MMM yyyy") : "";
      const meetingEmoji = "📖";
      
      let modeEmoji = "";
      let modeText = "";
      let zoomTotalValue = 0;

      switch(meetingMode) {
        case "hall":
          modeEmoji = "🏠";
          modeText = "Kingdom Hall Attendance";
          break;
        case "zoom":
          modeEmoji = "💻";
          modeText = "Zoom Attendance";
          zoomTotalValue = zoomTableTotal;
          break;
        case "hall_zoom":
          modeEmoji = "🏠+💻";
          modeText = "Kingdom Hall + Zoom Attendance";
          zoomTotalValue = zoomAttendance;
          break;
      }
      
      const trimmedCong = congregationName.trim();
      const header = `${trimmedCong ? `*${trimmedCong}*\n` : ''}${meetingEmoji} ${meetingType} Meeting - ${dateString}\n${modeEmoji} ${modeText}\n\n`;

      const sectionContents: Record<MessageSection, string> = {
        total: `*📊 Total Attendance: ${totalAttendance}*`,
        list: "",
        publishers: "",
      };

      if (meetingMode === "hall_zoom") {
        sectionContents.list = `*📋 Attendance List:*\n🏠 Kingdom Hall: ${hallAttendance}\n💻 Zoom: ${zoomTotalValue}`;
      } else if (meetingMode === "zoom") {
        const filledAttendees = attendees
          .filter((p) => p.name.trim() !== "" && p.count > 0)
          .sort((a, b) => a.name.localeCompare(b.name));

        if (filledAttendees.length > 0) {
          let listString = `*📋 Attendance List:*\n`;
          filledAttendees.forEach((p, index) => {
            listString += `${index + 1}. ${p.name}: ${p.count}\n`;
          });
          sectionContents.list = listString.trim();
        }
      }

      if (includePublisherStats && (meetingMode === 'hall' || meetingMode === 'hall_zoom')) {
        if (publishersPresent > 0 || publishersAbsent > 0) {
          sectionContents.publishers = `*👥 Publisher Report:*\n🗂️ Total Publishers: ${totalPublishers}\n✅ Present: ${publishersPresent}\n❌ Absent: ${publishersAbsent}`;
        }
      }

      const orderedSections = sectionOrder
        .map(section => sectionContents[section])
        .filter(content => content.trim() !== "")
        .join("\n\n");

      setGeneratedMessage(`${header}${orderedSections}`.trim());
    };

    generateMessage();

  }, [congregationName, date, meetingType, meetingMode, hallAttendance, zoomAttendance, attendees, zoomTableTotal, totalAttendance, includePublisherStats, publishersPresent, publishersAbsent, totalPublishers, sectionOrder]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [generatedMessage]);
  
  const handleThemeChange = (selectedTheme: Theme) => {
    setTheme(selectedTheme);
    localStorage.setItem("theme", selectedTheme);
    if (selectedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleAddRow = () => {
    setAttendees([...attendees, { id: Date.now(), name: "", count: 0 }]);
  };

  const handleRemoveRow = (id: number) => {
    setAttendees(attendees.filter((p) => p.id !== id));
  };

  const handleAttendeeChange = (
    id: number,
    field: "name" | "count",
    value: string | number
  ) => {
    let updatedValue = value;
    if (field === "name" && typeof value === "string" && value.length > 0) {
      updatedValue = value.charAt(0).toUpperCase() + value.slice(1);
    }

    const newAttendees = attendees.map((p) =>
      p.id === id ? { ...p, [field]: updatedValue } : p
    );

    // Auto-add 2 rows if editing the name in the last row and it's not empty
    const isLastRow = newAttendees[newAttendees.length - 1].id === id;
    if (
      isLastRow &&
      field === "name" &&
      typeof updatedValue === "string" &&
      updatedValue.trim() !== ""
    ) {
      newAttendees.push({ id: Date.now() + 1, name: "", count: 0 });
      newAttendees.push({ id: Date.now() + 2, name: "", count: 0 });
    }

    setAttendees(newAttendees);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
    field: "name" | "count"
  ) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const direction = e.key === "ArrowDown" ? 1 : -1;
      const nextIndex = index + direction;

      if (nextIndex >= 0 && nextIndex < attendees.length) {
        e.preventDefault();
        const container = document.querySelector('[data-zoom-table="true"]');
        if (container) {
          const inputs = container.querySelectorAll<HTMLInputElement>(
            `input[data-field="${field}"]`
          );
          if (inputs[nextIndex]) {
            inputs[nextIndex].focus();
          }
        }
      }
    }
  };
  
  const handleDateSelect = (selectedDate: Date | undefined) => {
    setIsDatePickerOpen(false);
    if (!selectedDate) {
        return;
    }
    setDate(selectedDate);
    const day = getDay(selectedDate);
    setMeetingType(day === 0 || day === 6 ? "Weekend" : "Midweek");
  };

  const copyToClipboard = () => {
    if (!generatedMessage) return;
    navigator.clipboard.writeText(generatedMessage);
    setIsCopied(true);
    toast({
      title: "Success!",
      description: "Message copied to clipboard.",
    });
    setTimeout(() => setIsCopied(false), 2000);
  };

  const shareToWhatsApp = () => {
    if (!generatedMessage) return;
    const encodedMessage = encodeURIComponent(generatedMessage);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleModeChange = (mode: MeetingMode) => {
    if (mode === 'hall_zoom') {
        setZoomAttendance(zoomTableTotal);
    }
    setMeetingMode(mode);
  }

  const sortAttendees = (direction: 'asc' | 'desc') => {
    const filled = attendees.filter(p => p.name.trim() !== '');
    const empty = attendees.filter(p => p.name.trim() === '');

    const sortedFilled = filled.sort((a, b) => {
        if (direction === 'asc') {
            return a.name.localeCompare(b.name);
        } else {
            return b.name.localeCompare(a.name);
        }
    });

    setAttendees([...sortedFilled, ...empty]);
  }

  const handleSectionOrderChange = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...sectionOrder];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex >= 0 && targetIndex < newOrder.length) {
      const temp = newOrder[index];
      newOrder[index] = newOrder[targetIndex];
      newOrder[targetIndex] = temp;
      setSectionOrder(newOrder);
    }
  };

  const renderZoomTable = () => (
     <div data-zoom-table="true">
        <div className="flex items-center justify-start gap-2 py-4">
            <Button onClick={() => sortAttendees('asc')} variant="outline" size="icon" aria-label="Sort A-Z">
                <ArrowDownAZ className="h-4 w-4" />
            </Button>
            <Button onClick={() => sortAttendees('desc')} variant="outline" size="icon" aria-label="Sort Z-A">
                <ArrowUpAZ className="h-4 w-4" />
            </Button>
        </div>
        <div className="mt-2 rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[15%] sm:w-[10%]">S.No</TableHead>
                <TableHead className="w-[45%] sm:w-[50%]">Name</TableHead>
                <TableHead className="w-[20%] sm:w-auto">Count</TableHead>
                <TableHead className="w-[20%] sm:w-auto text-right">Actions</TableHead>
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
                      data-field="name"
                      onChange={(e) =>
                        handleAttendeeChange(person.id, "name", e.target.value)
                      }
                      onKeyDown={(e) => handleKeyDown(e, index, "name")}
                      className="text-base"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      value={person.count || ''}
                      data-field="count"
                      onChange={(e) =>
                        handleAttendeeChange(person.id, "count", Number(e.target.value))
                      }
                      onKeyDown={(e) => handleKeyDown(e, index, "count")}
                      className="w-full text-base"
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
            Total Zoom: {zoomTableTotal}
          </div>
        </div>
      </div>
  );

  const renderPublisherStats = () => (
    <div className="space-y-6 pt-4">
        <div className="flex items-center space-x-2">
            <Switch id="publisher-stats-toggle" checked={includePublisherStats} onCheckedChange={setIncludePublisherStats} />
            <Label htmlFor="publisher-stats-toggle" className="flex items-center gap-2 text-base">
                <BookUser className="h-5 w-5" />
                Add Publisher Report
            </Label>
        </div>

        {includePublisherStats && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border rounded-lg animate-in fade-in-50">
                 <div className="space-y-2">
                    <Label htmlFor="publishers-present">Publishers Present</Label>
                    <Input
                        id="publishers-present"
                        type="number"
                        min="0"
                        value={publishersPresent || ''}
                        onChange={(e) => setPublishersPresent(Number(e.target.value))}
                        className="text-base w-48"
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="publishers-absent">Publishers Absent</Label>
                    <Input
                        id="publishers-absent"
                        type="number"
                        min="0"
                        value={publishersAbsent || ''}
                        onChange={(e) => setPublishersAbsent(Number(e.target.value))}
                        className="text-base w-48"
                    />
                </div>
                <div className="md:col-span-2 text-right font-bold text-lg">
                    Total Publishers: {totalPublishers}
                </div>
            </div>
        )}
    </div>
  );

  const renderRearrangeSection = () => (
    <div className="space-y-4 pt-4">
        <div className="flex items-center space-x-2">
          <Switch id="rearrange-toggle" checked={showRearrange} onCheckedChange={setShowRearrange} />
          <Label htmlFor="rearrange-toggle" className="flex items-center gap-2 text-base">
            <ArrowDownUp className="h-5 w-5" />
            Rearrange Message
          </Label>
        </div>
        
        {showRearrange && (
          <div className="p-4 border rounded-lg space-y-2 animate-in fade-in-50">
              {sectionOrder.map((section, index) => {
                  const showPublisher = includePublisherStats && (publishersPresent > 0 || publishersAbsent > 0);
                  const showList = meetingMode === 'hall_zoom' || (meetingMode === 'zoom' && attendees.some(p => p.name.trim() !== '' && p.count > 0));

                  if (section === 'publishers' && !showPublisher) return null;
                  if (section === 'list' && !showList) return null;

                  return (
                      <div key={section} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                          <span className="font-medium">{sectionLabels[section]}</span>
                          <div className="flex gap-1">
                              <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleSectionOrderChange(index, 'up')}
                                  disabled={index === 0}
                                  aria-label={`Move ${sectionLabels[section]} up`}
                              >
                                  <ArrowUp className="h-4 w-4" />
                              </Button>
                              <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleSectionOrderChange(index, 'down')}
                                  disabled={index === sectionOrder.length - 1}
                                  aria-label={`Move ${sectionLabels[section]} down`}
                              >
                                  <ArrowDown className="h-4 w-4" />
                              </Button>
                          </div>
                      </div>
                  );
              })}
          </div>
        )}
    </div>
  );

  if (!isClient) {
    return null;
  }

  return (
    <div className="w-full max-w-3xl space-y-8">
      <Card className="w-full shadow-lg">
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-3xl font-headline">
              JW Meeting Attendance
            </CardTitle>
            <div className="flex items-center gap-2">
              <InstallPwaButton />
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="icon" className="h-9 w-9 shrink-0" aria-label="Application info">
                    <Info className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-72 p-4" align="end">
                  <div className="space-y-3">
                    <p className="text-sm font-medium leading-tight">
                      More information about this application:
                    </p>
                    <a 
                      href="https://github.com/JoshvaJoel/JWMeetingAttendance" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline font-semibold"
                    >
                      <Github className="h-4 w-4" />
                      GitHub 🔗
                    </a>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <CardDescription>
            A real-time, browser-only generator for WhatsApp attendance messages — updates instantly as you type and never stores any data.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="congregation">Congregation Name</Label>
              <Input
                id="congregation"
                placeholder="e.g., Greenfield Congregation"
                value={congregationName}
                onChange={(e) => {
                  const val = e.target.value;
                  const capitalized = val.length > 0 ? val.charAt(0).toUpperCase() + val.slice(1) : val;
                  setCongregationName(capitalized);
                }}
                className="text-base"
                autoComplete="organization"
              />
            </div>
            <div className="space-y-2">
              <Label>Meeting Date</Label>
              <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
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
                    onSelect={handleDateSelect}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Meeting Type</Label>
              <Select
                value={meetingType}
                onValueChange={(value) => setMeetingType(value as MeetingType)}
              >
                <SelectTrigger className="text-base">
                  <SelectValue placeholder="Select meeting type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Midweek">Midweek</SelectItem>
                  <SelectItem value="Weekend">Weekend</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Meeting Mode</Label>
              <RadioGroup
                value={meetingMode}
                onValueChange={(value: string) => handleModeChange(value as MeetingMode)}
                className="flex items-center space-x-4 pt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="hall" id="hall" />
                  <Label htmlFor="hall" className="flex items-center gap-2 text-base">
                    <Building className="h-5 w-5" /> Kingdom Hall
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="zoom" id="zoom" />
                  <Label htmlFor="zoom" className="flex items-center gap-2 text-base">
                    <Video className="h-5 w-5" /> Zoom
                  </Label>
                </div>
                 <div className="flex items-center space-x-2">
                  <RadioGroupItem value="hall_zoom" id="hall_zoom" />
                  <Label htmlFor="hall_zoom" className="flex items-center gap-2 text-base">
                    <Users className="h-5 w-5" /> Hall + Zoom
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label>View</Label>
              <RadioGroup
                value={theme}
                onValueChange={(value: string) => handleThemeChange(value as Theme)}
                className="flex items-center space-x-4 pt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="light" id="light" />
                  <Label htmlFor="light" className="flex items-center gap-2 text-base">
                    <Sun className="h-5 w-5" /> Light Mode
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="dark" id="dark" />
                  <Label htmlFor="dark" className="flex items-center gap-2 text-base">
                    <Moon className="h-5 w-5" /> Dark Mode
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div>
            <Label className="text-lg font-medium">Attendance</Label>
            {meetingMode === "zoom" ? (
              <>
                {renderZoomTable()}
              </>
            ) : meetingMode === 'hall' ? (
                <>
                    <div className="mt-4 space-y-2">
                        <Label htmlFor="hall-attendance">Number present at Kingdom Hall</Label>
                        <Input
                            id="hall-attendance"
                            type="number"
                            min="0"
                            value={hallAttendance || ''}
                            onChange={(e) => setHallAttendance(Number(e.target.value))}
                            className="text-base w-48"
                        />
                    </div>
                    {renderPublisherStats()}
                </>
            ) : (
              <div className="space-y-6">
                 <div className="mt-4 space-y-2">
                    <Label htmlFor="hybrid-hall-attendance">How many attended at the Kingdom Hall?</Label>
                    <Input
                        id="hybrid-hall-attendance"
                        type="number"
                        min="0"
                        value={hallAttendance || ''}
                        onChange={(e) => setHallAttendance(Number(e.target.value))}
                        className="text-base w-48"
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="hybrid-zoom-attendance">How many joined on Zoom?</Label>
                    <Input
                        id="hybrid-zoom-attendance"
                        type="number"
                        min="0"
                        value={zoomAttendance || ''}
                        onChange={(e) => setZoomAttendance(Number(e.target.value))}
                        className="text-base w-48"
                    />
                </div>
                <div className="text-right font-bold text-xl">
                    Grand Total: {totalAttendance}
                </div>
                {renderPublisherStats()}
              </div>
            )}
          </div>
          <Separator />
          {renderRearrangeSection()}
        </CardContent>
      </Card>

      {generatedMessage && (
        <Card className="w-full shadow-lg transition-all animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-headline">Generated Message</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              ref={textareaRef}
              readOnly
              value={generatedMessage}
              className="text-base whitespace-pre-wrap overflow-hidden resize-none"
            />
          </CardContent>
          <CardFooter className="flex items-center gap-4">
            <Button onClick={copyToClipboard} variant="outline" className="w-full">
              {isCopied ? (
                <ClipboardCheck className="mr-2" />
              ) : (
                <Copy className="mr-2" />
              )}
              {isCopied ? "Copied" : "Copy Message"}
            </Button>
            <Button onClick={shareToWhatsApp} className="w-full bg-[#25D366] hover:bg-[#25D366]/90">
               <WhatsappIcon className="mr-2" />
              Share to WhatsApp
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
