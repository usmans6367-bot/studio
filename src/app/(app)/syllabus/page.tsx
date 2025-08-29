

"use client";

import { useState, useMemo } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { reetMainsSciMathsSyllabus, Subject } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import CountdownTimer from "@/components/countdown-timer";

type SyllabusChoice = "REET MAINS SCI MATHS";

const mathTasks = [
    { name: 'Indices' },
    { name: 'Algebra Expressions' },
    { name: 'Factors' },
    { name: 'Equations' },
    { name: 'Square & Square Root' },
    { name: 'Cube & Cube Root' },
    { name: 'Simple Interest' },
    { name: 'Compound Interest' },
    { name: 'Ratio And Proportion' },
    { name: 'Percentage' },
    { name: 'Lines And Angles' },
    { name: 'Plane Figures' },
    { name: 'Area & Perimeter' },
    { name: 'Surface Area &Volume' },
    { name: 'Statics' },
    { name: 'Graphs' },
    { name: 'Probability' },
    { name: 'Pedagogy' },
];

const scienceTasks = [
    { name: 'Living vs Non Living' },
    { name: 'Micro Organisms' },
    { name: 'Plant Biology' },
    { name: 'Nutrition' },
    { name: 'Respiration' },
    { name: 'Excretion' },
    { name: 'Animal Biology' },
    { name: 'Cell' },
    { name: 'Structure' },
    { name: 'Functions' },
    { name: 'Human Body & Health' },
    { name: 'Diseases & Deficiency' },
    { name: 'Reproduction' },
    { name: 'Adolescence' },
    { name: 'Force And Motion' },
    { name: 'Pressure And Energy' },
    { name: 'Heat & Temperature' },
    { name: 'Light & Sound' },
    { name: 'Electricity & Magnetism' },
    { name: 'Matter & Chemistry' },
    { name: 'Atoms' },
    { name: 'Molecules' },
    { name: 'Elements' },
    { name: 'Chemical Change' },
    { name: 'Solar System' },
    { name: 'Environment & Con.' },
    { name: 'AgriCulture Mana. Raja.' },
    { name: 'Science & Tech' },
    { name: 'Science Pedagogy' },
];

const rajGeographyTasks = [
  { name: 'भौगौलिक स्वरूप' },
  { name: 'मानसून तंत्र' },
  { name: 'जलवायु' },
  { name: 'नदियाँ' },
  { name: 'झीलें' },
  { name: 'बांध' },
  { name: 'वन संपदा' },
  { name: 'राष्ट्रीय उध्यान' },
  { name: 'अभ्यारण् य' },
  { name: 'मृदा व मृदा संरक्षण' },
  { name: 'प्रमुख फसलें' },
  { name: 'जनसंख्या' },
  { name: 'जनजातिया व क्षेत्र' },
  { name: 'खनिज' },
  { name: 'ऊर्जा संसाधन' },
  { name: 'पर्यटन' },
  { name: 'परिवहन' },
];

const rajHistoryTasks = [
    { name: 'प्राचीन सभ्यताएं' },
    { name: 'जनपद' },
    { name: '1857 की क्रांति' },
    { name: 'प्रजामण्डल' },
    { name: 'जन जातिय आंदोलन' },
    { name: 'किसान आंदोलन' },
    { name: 'एकीकरण' },
    { name: 'राजवंश' },
    { name: 'गुर्जर-प्र तिहार' },
    { name: 'मेवा ड़' },
    { name: 'मा रवाड' },
    { name: 'अजमे र' },
    { name: 'बीका ने र' },
    { name: 'जैस लमे र' },
    { name: 'जयपुर' },
    { name: 'हाडा वंश' },
    { name: 'अन्य सभी प्रमुख वंश' },
];

const rajArtCultureTasks = [
    { name: 'मेले' },
    { name: 'त्योहार' },
    { name: 'किले-महल-स्मारक' },
    { name: 'प्रमुख व्यक्तित्त्व' },
    { name: 'लोक कला' },
    { name: 'संगीत' },
    { name: 'नृत्य' },
    { name: 'नाट्य' },
    { name: 'चित्रकला' },
    { name: 'हस्तशि ल् प' },
    { name: 'वेशभूषा व आभूषण' },
    { name: 'लोकदेवता व दे वियाँ' },
    { name: 'लोक संत' },
    { name: 'राजस्थानी साहित्य' },
    { name: 'क्षेत्रिय बोलियाँ' },
];

const generalKnowledgeTasks = [
    { name: 'प्रतिक चिन्ह' },
    { name: 'फ्लैग शीप योजनाएं' },
    { name: 'प्रमुख अनुसंधान केन्द्र' },
    { name: 'धार्मिकस्थल' },
    { name: 'प्रमुख खिलाड़ी' },
    { name: 'प्रमुख नगर व स्थल' },
    { name: 'उद्योग' },
    { name: 'राजनैतिक व प्रशासनिक व्यवस्था' },
    { name: 'जनकल्याणकारी योजनाएं' },
    { name: 'करंट अफेयर' },
    { name: 'पुरस्कार' },
];

const teachingMethodTasks = [
    { name: 'विधार्थी कल्याण योजना' },
    { name: 'शिक्षण विधियाँ' },
    { name: 'विद्यालय प्रबंधन व समिति' },
    { name: 'राष्ट्रीय शिक्षा नीति 2020' },
    { name: 'RTE 2009' },
    { name: 'शिक्षण अधिगम नवाचार' },
];


type TaskProgress = {
  reading: boolean;
  revision: boolean;
  finalReading: boolean;
  test: boolean;
};

const initialTaskProgress = {
    reading: false,
    revision: false,
    finalReading: false,
    test: false,
};

const initialMathTasksState = mathTasks.reduce((acc, task) => {
    acc[task.name] = { ...initialTaskProgress };
    return acc;
}, {} as Record<string, TaskProgress>);

const initialScienceTasksState = scienceTasks.reduce((acc, task) => {
    acc[task.name] = { ...initialTaskProgress };
    return acc;
}, {} as Record<string, TaskProgress>);

const initialRajGeographyTasksState = rajGeographyTasks.reduce((acc, task) => {
    acc[task.name] = { ...initialTaskProgress };
    return acc;
}, {} as Record<string, TaskProgress>);

const initialRajHistoryTasksState = rajHistoryTasks.reduce((acc, task) => {
    acc[task.name] = { ...initialTaskProgress };
    return acc;
}, {} as Record<string, TaskProgress>);

const initialRajArtCultureTasksState = rajArtCultureTasks.reduce((acc, task) => {
    acc[task.name] = { ...initialTaskProgress };
    return acc;
}, {} as Record<string, TaskProgress>);

const initialGeneralKnowledgeTasksState = generalKnowledgeTasks.reduce((acc, task) => {
    acc[task.name] = { ...initialTaskProgress };
    return acc;
}, {} as Record<string, TaskProgress>);

const initialTeachingMethodTasksState = teachingMethodTasks.reduce((acc, task) => {
    acc[task.name] = { ...initialTaskProgress };
    return acc;
}, {} as Record<string, TaskProgress>);


export default function SyllabusPage() {
  const [activeSyllabus, setActiveSyllabus] = useState<SyllabusChoice>("REET MAINS SCI MATHS");
  const [activeSubject, setActiveSubject] = useState<string | null>('Mathematics');
  const [mathTasksState, setMathTasksState] = useState<Record<string, TaskProgress>>(initialMathTasksState);
  const [scienceTasksState, setScienceTasksState] = useState<Record<string, TaskProgress>>(initialScienceTasksState);
  const [rajGeographyTasksState, setRajGeographyTasksState] = useState<Record<string, TaskProgress>>(initialRajGeographyTasksState);
  const [rajHistoryTasksState, setRajHistoryTasksState] = useState<Record<string, TaskProgress>>(initialRajHistoryTasksState);
  const [rajArtCultureTasksState, setRajArtCultureTasksState] = useState<Record<string, TaskProgress>>(initialRajArtCultureTasksState);
  const [generalKnowledgeTasksState, setGeneralKnowledgeTasksState] = useState<Record<string, TaskProgress>>(initialGeneralKnowledgeTasksState);
  const [teachingMethodTasksState, setTeachingMethodTasksState] = useState<Record<string, TaskProgress>>(initialTeachingMethodTasksState);


  const syllabi: Record<SyllabusChoice, Subject[]> = {
    "REET MAINS SCI MATHS": reetMainsSciMathsSyllabus,
  };

  const currentSyllabus = syllabi[activeSyllabus];
  const selectedSubject = currentSyllabus.find(s => s.name === activeSubject);

  const handleSubjectClick = (subjectName: string) => {
    setActiveSubject(prev => prev === subjectName ? null : subjectName);
  }

  const handleMathTaskChange = (taskName: string, field: keyof TaskProgress, checked: boolean) => {
    setMathTasksState(prev => ({
        ...prev,
        [taskName]: {
            ...prev[taskName],
            [field]: checked,
        }
    }));
  };

  const handleScienceTaskChange = (taskName: string, field: keyof TaskProgress, checked: boolean) => {
    setScienceTasksState(prev => ({
        ...prev,
        [taskName]: {
            ...prev[taskName],
            [field]: checked,
        }
    }));
  };

  const handleRajGeographyTaskChange = (taskName: string, field: keyof TaskProgress, checked: boolean) => {
    setRajGeographyTasksState(prev => ({
        ...prev,
        [taskName]: {
            ...prev[taskName],
            [field]: checked,
        }
    }));
  };
    
  const handleRajHistoryTaskChange = (taskName: string, field: keyof TaskProgress, checked: boolean) => {
    setRajHistoryTasksState(prev => ({
        ...prev,
        [taskName]: {
            ...prev[taskName],
            [field]: checked,
        }
    }));
  };

  const handleRajArtCultureTaskChange = (taskName: string, field: keyof TaskProgress, checked: boolean) => {
    setRajArtCultureTasksState(prev => ({
        ...prev,
        [taskName]: {
            ...prev[taskName],
            [field]: checked,
        }
    }));
  };

  const handleGeneralKnowledgeTaskChange = (taskName: string, field: keyof TaskProgress, checked: boolean) => {
    setGeneralKnowledgeTasksState(prev => ({
        ...prev,
        [taskName]: {
            ...prev[taskName],
            [field]: checked,
        }
    }));
    };

    const handleTeachingMethodTaskChange = (taskName: string, field: keyof TaskProgress, checked: boolean) => {
        setTeachingMethodTasksState(prev => ({
            ...prev,
            [taskName]: {
                ...prev[taskName],
                [field]: checked,
            }
        }));
    };

  const calculateTaskProgress = (task: TaskProgress) => {
    const total = Object.values(task).length;
    const completed = Object.values(task).filter(Boolean).length;
    return (completed / total) * 100;
  };
  
  const totalMathProgress = useMemo(() => {
    const totalTasks = mathTasks.length;
    if (totalTasks === 0) return 0;
    const totalProgressSum = mathTasks.reduce((sum, task) => {
        const progress = calculateTaskProgress(mathTasksState[task.name]);
        return sum + progress;
    }, 0);
    return totalProgressSum / totalTasks;
  }, [mathTasksState]);

  const totalScienceProgress = useMemo(() => {
    const totalTasks = scienceTasks.length;
    if (totalTasks === 0) return 0;
    const totalProgressSum = scienceTasks.reduce((sum, task) => {
        const progress = calculateTaskProgress(scienceTasksState[task.name]);
        return sum + progress;
    }, 0);
    return totalProgressSum / totalTasks;
    }, [scienceTasksState]);
    
    const totalRajGeographyProgress = useMemo(() => {
        const totalTasks = rajGeographyTasks.length;
        if (totalTasks === 0) return 0;
        const totalProgressSum = rajGeographyTasks.reduce((sum, task) => {
            const progress = calculateTaskProgress(rajGeographyTasksState[task.name]);
            return sum + progress;
        }, 0);
        return totalProgressSum / totalTasks;
    }, [rajGeographyTasksState]);

    const totalRajHistoryProgress = useMemo(() => {
        const totalTasks = rajHistoryTasks.length;
        if (totalTasks === 0) return 0;
        const totalProgressSum = rajHistoryTasks.reduce((sum, task) => {
            const progress = calculateTaskProgress(rajHistoryTasksState[task.name]);
            return sum + progress;
        }, 0);
        return totalProgressSum / totalTasks;
    }, [rajHistoryTasksState]);

    const totalRajArtCultureProgress = useMemo(() => {
        const totalTasks = rajArtCultureTasks.length;
        if (totalTasks === 0) return 0;
        const totalProgressSum = rajArtCultureTasks.reduce((sum, task) => {
            const progress = calculateTaskProgress(rajArtCultureTasksState[task.name]);
            return sum + progress;
        }, 0);
        return totalProgressSum / totalTasks;
    }, [rajArtCultureTasksState]);

    const totalGeneralKnowledgeProgress = useMemo(() => {
        const totalTasks = generalKnowledgeTasks.length;
        if (totalTasks === 0) return 0;
        const totalProgressSum = generalKnowledgeTasks.reduce((sum, task) => {
            const progress = calculateTaskProgress(generalKnowledgeTasksState[task.name]);
            return sum + progress;
        }, 0);
        return totalProgressSum / totalTasks;
    }, [generalKnowledgeTasksState]);

    const totalTeachingMethodProgress = useMemo(() => {
        const totalTasks = teachingMethodTasks.length;
        if (totalTasks === 0) return 0;
        const totalProgressSum = teachingMethodTasks.reduce((sum, task) => {
            const progress = calculateTaskProgress(teachingMethodTasksState[task.name]);
            return sum + progress;
        }, 0);
        return totalProgressSum / totalTasks;
    }, [teachingMethodTasksState]);

  const overallProgress = useMemo(() => {
    const allProgress = [
      totalMathProgress,
      totalScienceProgress,
      totalRajGeographyProgress,
      totalRajHistoryProgress,
      totalRajArtCultureProgress,
      totalGeneralKnowledgeProgress,
      totalTeachingMethodProgress,
    ];
    const total = allProgress.reduce((sum, progress) => sum + progress, 0);
    return total / allProgress.length;
  }, [
    totalMathProgress,
    totalScienceProgress,
    totalRajGeographyProgress,
    totalRajHistoryProgress,
    totalRajArtCultureProgress,
    totalGeneralKnowledgeProgress,
    totalTeachingMethodProgress,
  ]);


  const renderContent = () => {
    if (!selectedSubject) {
        return (
            <div className="p-6 text-center text-muted-foreground">
                Select a subject to see the chapters.
            </div>
        );
    }
    if (selectedSubject.name === 'Mathematics') {
        return (
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[50px]">#</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Revision</TableHead>
                    <TableHead>Final Reading</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Progress</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mathTasks.map((task, index) => {
                    const taskProgress = mathTasksState[task.name];
                    const progressPercentage = calculateTaskProgress(taskProgress);
                    return (
                    <TableRow key={task.name}>
                        <TableCell>{index + 1}.</TableCell>
                        <TableCell className="font-medium whitespace-nowrap">{task.name}</TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.reading}
                            onCheckedChange={(checked) => handleMathTaskChange(task.name, 'reading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.revision}
                            onCheckedChange={(checked) => handleMathTaskChange(task.name, 'revision', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.finalReading}
                            onCheckedChange={(checked) => handleMathTaskChange(task.name, 'finalReading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.test}
                            onCheckedChange={(checked) => handleMathTaskChange(task.name, 'test', !!checked)}
                        />
                        </TableCell>
                        <TableCell className="min-w-[150px]">
                        <div className="flex items-center gap-2">
                            <Progress value={progressPercentage} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground">{progressPercentage.toFixed(0)}%</span>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
                <div className="bg-primary/10 text-primary font-bold p-2 text-center sticky left-0">
                    Total Progress: {totalMathProgress.toFixed(2)}%
                </div>
            </div>
        )
    }
    if (selectedSubject.name === 'Science') {
        return (
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[50px]">#</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Revision</TableHead>
                    <TableHead>Final Reading</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Progress</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {scienceTasks.map((task, index) => {
                    const taskProgress = scienceTasksState[task.name];
                    const progressPercentage = calculateTaskProgress(taskProgress);
                    return (
                    <TableRow key={task.name}>
                        <TableCell>{index + 1}.</TableCell>
                        <TableCell className="font-medium whitespace-nowrap">{task.name}</TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.reading}
                            onCheckedChange={(checked) => handleScienceTaskChange(task.name, 'reading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.revision}
                            onCheckedChange={(checked) => handleScienceTaskChange(task.name, 'revision', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.finalReading}
                            onCheckedChange={(checked) => handleScienceTaskChange(task.name, 'finalReading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.test}
                            onCheckedChange={(checked) => handleScienceTaskChange(task.name, 'test', !!checked)}
                        />
                        </TableCell>
                        <TableCell className="min-w-[150px]">
                        <div className="flex items-center gap-2">
                            <Progress value={progressPercentage} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground">{progressPercentage.toFixed(0)}%</span>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
                <div className="bg-primary/10 text-primary font-bold p-2 text-center sticky left-0">
                    Total Progress: {totalScienceProgress.toFixed(2)}%
                </div>
            </div>
        )
    }
    if (selectedSubject.name === 'RAJ GEOGRAPHY') {
        return (
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[50px]">#</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Revision</TableHead>
                    <TableHead>Final Reading</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Progress</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rajGeographyTasks.map((task, index) => {
                    const taskProgress = rajGeographyTasksState[task.name];
                    const progressPercentage = calculateTaskProgress(taskProgress);
                    return (
                    <TableRow key={task.name}>
                        <TableCell>{index + 1}.</TableCell>
                        <TableCell className="font-medium whitespace-nowrap">{task.name}</TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.reading}
                            onCheckedChange={(checked) => handleRajGeographyTaskChange(task.name, 'reading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.revision}
                            onCheckedChange={(checked) => handleRajGeographyTaskChange(task.name, 'revision', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.finalReading}
                            onCheckedChange={(checked) => handleRajGeographyTaskChange(task.name, 'finalReading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.test}
                            onCheckedChange={(checked) => handleRajGeographyTaskChange(task.name, 'test', !!checked)}
                        />
                        </TableCell>
                        <TableCell className="min-w-[150px]">
                        <div className="flex items-center gap-2">
                            <Progress value={progressPercentage} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground">{progressPercentage.toFixed(0)}%</span>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
                <div className="bg-primary/10 text-primary font-bold p-2 text-center sticky left-0">
                    Total Progress: {totalRajGeographyProgress.toFixed(2)}%
                </div>
            </div>
        )
    }

    if (selectedSubject.name === 'RAJ HISTORY') {
        return (
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[50px]">#</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Revision</TableHead>
                    <TableHead>Final Reading</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Progress</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rajHistoryTasks.map((task, index) => {
                    const taskProgress = rajHistoryTasksState[task.name];
                    const progressPercentage = calculateTaskProgress(taskProgress);
                    return (
                    <TableRow key={task.name}>
                        <TableCell>{index + 1}.</TableCell>
                        <TableCell className="font-medium whitespace-nowrap">{task.name}</TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.reading}
                            onCheckedChange={(checked) => handleRajHistoryTaskChange(task.name, 'reading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.revision}
                            onCheckedChange={(checked) => handleRajHistoryTaskChange(task.name, 'revision', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.finalReading}
                            onCheckedChange={(checked) => handleRajHistoryTaskChange(task.name, 'finalReading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.test}
                            onCheckedChange={(checked) => handleRajHistoryTaskChange(task.name, 'test', !!checked)}
                        />
                        </TableCell>
                        <TableCell className="min-w-[150px]">
                        <div className="flex items-center gap-2">
                            <Progress value={progressPercentage} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground">{progressPercentage.toFixed(0)}%</span>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
                <div className="bg-primary/10 text-primary font-bold p-2 text-center sticky left-0">
                    Total Progress: {totalRajHistoryProgress.toFixed(2)}%
                </div>
            </div>
        )
    }

    if (selectedSubject.name === 'RAJ ART & CULTURE') {
        return (
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[50px]">#</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Revision</TableHead>
                    <TableHead>Final Reading</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Progress</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rajArtCultureTasks.map((task, index) => {
                    const taskProgress = rajArtCultureTasksState[task.name];
                    const progressPercentage = calculateTaskProgress(taskProgress);
                    return (
                    <TableRow key={task.name}>
                        <TableCell>{index + 1}.</TableCell>
                        <TableCell className="font-medium whitespace-nowrap">{task.name}</TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.reading}
                            onCheckedChange={(checked) => handleRajArtCultureTaskChange(task.name, 'reading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.revision}
                            onCheckedChange={(checked) => handleRajArtCultureTaskChange(task.name, 'revision', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.finalReading}
                            onCheckedChange={(checked) => handleRajArtCultureTaskChange(task.name, 'finalReading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox 
                            checked={taskProgress.test}
                            onCheckedChange={(checked) => handleRajArtCultureTaskChange(task.name, 'test', !!checked)}
                        />
                        </TableCell>
                        <TableCell className="min-w-[150px]">
                        <div className="flex items-center gap-2">
                            <Progress value={progressPercentage} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground">{progressPercentage.toFixed(0)}%</span>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
                <div className="bg-primary/10 text-primary font-bold p-2 text-center sticky left-0">
                    Total Progress: {totalRajArtCultureProgress.toFixed(2)}%
                </div>
            </div>
        )
    }

    if (selectedSubject.name === 'General Knowledge') {
        return (
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[50px]">#</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Revision</TableHead>
                    <TableHead>Final Reading</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Progress</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {generalKnowledgeTasks.map((task, index) => {
                    const taskProgress = generalKnowledgeTasksState[task.name];
                    const progressPercentage = calculateTaskProgress(taskProgress);
                    return (
                    <TableRow key={task.name}>
                        <TableCell>{index + 1}.</TableCell>
                        <TableCell className="font-medium whitespace-nowrap">{task.name}</TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.reading}
                            onCheckedChange={(checked) => handleGeneralKnowledgeTaskChange(task.name, 'reading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.revision}
                            onCheckedChange={(checked) => handleGeneralKnowledgeTaskChange(task.name, 'revision', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.finalReading}
                            onCheckedChange={(checked) => handleGeneralKnowledgeTaskChange(task.name, 'finalReading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.test}
                            onCheckedChange={(checked) => handleGeneralKnowledgeTaskChange(task.name, 'test', !!checked)}
                        />
                        </TableCell>
                        <TableCell className="min-w-[150px]">
                        <div className="flex items-center gap-2">
                            <Progress value={progressPercentage} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground">{progressPercentage.toFixed(0)}%</span>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
                <div className="bg-primary/10 text-primary font-bold p-2 text-center sticky left-0">
                    Total Progress: {totalGeneralKnowledgeProgress.toFixed(2)}%
                </div>
            </div>
        )
    }

    if (selectedSubject.name === 'Teaching Method') {
        return (
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[50px]">#</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Reading</TableHead>
                    <TableHead>Revision</TableHead>
                    <TableHead>Final Reading</TableHead>
                    <TableHead>Test</TableHead>
                    <TableHead>Progress</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {teachingMethodTasks.map((task, index) => {
                    const taskProgress = teachingMethodTasksState[task.name];
                    const progressPercentage = calculateTaskProgress(taskProgress);
                    return (
                    <TableRow key={task.name}>
                        <TableCell>{index + 1}.</TableCell>
                        <TableCell className="font-medium whitespace-nowrap">{task.name}</TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.reading}
                            onCheckedChange={(checked) => handleTeachingMethodTaskChange(task.name, 'reading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.revision}
                            onCheckedChange={(checked) => handleTeachingMethodTaskChange(task.name, 'revision', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.finalReading}
                            onCheckedChange={(checked) => handleTeachingMethodTaskChange(task.name, 'finalReading', !!checked)}
                        />
                        </TableCell>
                        <TableCell>
                        <Checkbox
                            checked={taskProgress.test}
                            onCheckedChange={(checked) => handleTeachingMethodTaskChange(task.name, 'test', !!checked)}
                        />
                        </TableCell>
                        <TableCell className="min-w-[150px]">
                        <div className="flex items-center gap-2">
                            <Progress value={progressPercentage} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground">{progressPercentage.toFixed(0)}%</span>
                        </div>
                        </TableCell>
                    </TableRow>
                    )})}
                </TableBody>
                </Table>
                <div className="bg-primary/10 text-primary font-bold p-2 text-center sticky left-0">
                    Total Progress: {totalTeachingMethodProgress.toFixed(2)}%
                </div>
            </div>
        )
    }

    return (
        <Accordion type="single" collapsible className="w-full" value={`item-0`}>
            <AccordionItem value={`item-0`} key={selectedSubject.name}>
            <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                {selectedSubject.name} Chapters
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-4">
                <div className="space-y-4">
                {selectedSubject.chapters.length > 0 ? selectedSubject.chapters.map((chapter) => (
                    <div key={chapter.name}>
                    <div className="flex justify-between items-center mb-1">
                        <p className="text-sm font-medium">{chapter.name}</p>
                        <p className="text-sm text-muted-foreground">{chapter.completed}%</p>
                    </div>
                    <Progress value={chapter.completed} aria-label={`${chapter.name} completion`} />
                    </div>
                )) : (
                    <p className="text-sm text-muted-foreground">No chapters available for this subject yet.</p>
                )}
                </div>
            </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
  }

  return (
    <div className="container mx-auto py-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Syllabus & Progress</h1>
        <p className="text-muted-foreground">Track your completion for each subject and chapter.</p>
      </div>

      <div className="space-y-4 mb-4">
        <div className="flex items-center gap-4">
            <Button
            onClick={() => {
                setActiveSyllabus("REET MAINS SCI MATHS");
                setActiveSubject(null);
            }}
            variant={activeSyllabus === "REET MAINS SCI MATHS" ? "default" : "outline"}
            >
            REET MAINS SCI MATHS
            </Button>
            {activeSyllabus === "REET MAINS SCI MATHS" && (
            <div className="w-full">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-primary">Full Syllabus Progess</span>
                    <span className="text-sm font-bold text-primary">{overallProgress.toFixed(0)}%</span>
                </div>
                <Progress value={overallProgress} className="h-3" />
            </div>
            )}
        </div>
      </div>
      
      {activeSyllabus === "REET MAINS SCI MATHS" && (
        <>
          <div className="mb-4">
            <CountdownTimer targetDate="2026-01-17T00:00:00" />
          </div>
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {currentSyllabus.map(subject => (
                  <Button key={subject.name} onClick={() => handleSubjectClick(subject.name)} variant={activeSubject === subject.name ? "default" : "outline"}>
                      {subject.name}
                  </Button>
              ))}
            </div>
          </div>
        </>
      )}

      <Card>
        <CardContent className="p-0">
            {renderContent()}
        </CardContent>
      </Card>
    </div>
  );
}



    

    



