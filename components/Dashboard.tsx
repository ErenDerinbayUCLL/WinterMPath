import {
    Badge,
    Box,
    Button,
    Divider,
    Group,
    Image,
    Progress,
    Select,
    SimpleGrid,
    Stack,
    Text,
    Title
} from "@mantine/core";
import {AreaChart, BarChart} from '@mantine/charts';
import {emotionalWellbeing, financialSituation, currentAffairsInfluence} from "../util/data";
import PaperContainer from "./shared/PaperContainer";
import styles from '../styles/dashboard.module.css'
import {useState} from "react";

export const Dashboard = () => {
    const [wellbeingGroup, setWellbeingGroup] = useState("financial_comfort");
    const [financialGroup, setFinancialGroup] = useState("financial_comfort")
    const [currentAffairsGroup, setCurrentAffairsGroup] = useState("financial_comfort");

    const groupOptions = [
        { label: "Financial comfort", value: "financial_comfort" },
        { label: "Stress level", value: "stress_level" },
        { label: "Age", value: "age" },
        { label: "Gender", value: "gender" },
        { label: "Student status", value: "student_status" },
    ];

    const makeGroupDropdown = (value: string, onChange: (v: string) => void) => (
        <Select
            placeholder="Select a group"
            value={value}
            onChange={(v) => onChange(v ?? groupOptions[0].value)}
            data={groupOptions.map(option => ({ label: option.label, value: option.value }))}
            size="xs"
            radius="sm"
            w={150}
            styles={(theme) => ({
                input: {
                    backgroundColor: theme.colors.lightBlue[1],
                },
            })}
        />
    );

    const getSeriesForGroup = (groupOption: string): { name: string; label: string; color: string }[] => {
        switch (groupOption) {
            case "financial_comfort":
                return [
                    { name: 'financially_comfortable', label: 'Easy to get by', color: 'indigo.6' },
                    { name: 'financially_strained', label: 'Difficult to get by', color: 'blue.6' },
                ];
            case "stress_level":
                return [
                    { name: 'low_stress', label: 'Low stress', color: 'indigo.6' },
                    { name: 'high_stress', label: 'High stress', color: 'blue.6' },
                ];
            case "age":
                return [
                    { name: 'young', label: 'Young', color: 'indigo.6' },
                    { name: 'old', label: 'Older', color: 'blue.6' },
                ];
            case "gender":
                return [
                    { name: 'male', label: 'Male', color: 'indigo.6' },
                    { name: 'female', label: 'Female', color: 'blue.6' },
                ];
            case "student_status":
                return [
                    { name: 'student', label: 'Student', color: 'indigo.6' },
                    { name: 'non_student', label: 'Non-student', color: 'blue.6' },
                ];
            default:
                return [];
        }
    };

    const getFinancialBars = (groupOption: string) => {
        const series = getSeriesForGroup(groupOption);
        return series.map((s, i) => ({
            label: s.label,
            color: i === 0 ? 'blue' : 'indigo',
            value: financialSituation.find(d => d.group === s.name)?.value ?? 0,
        }));
    };

    const getCurrentAffairsBars = (groupOption: string) => {
        const series = getSeriesForGroup(groupOption);
        return series.map((s, i) => ({
            label: s.label,
            color: i === 0 ? 'blue' : 'indigo',
            value: currentAffairsInfluence.find(d => d.group === s.name)?.value ?? 0,
        }));
    };

    const financialBars = getFinancialBars(financialGroup);
    const currentAffairsBars = getCurrentAffairsBars(currentAffairsGroup);

    return (
        <Stack p={50} pl={250} pr={250}>
            <Group justify="space-between" bg="lightBlue.1">
                <Stack gap={0}>
                    <Group gap="xs">
                        <Box
                            w={10}
                            h={10}
                            className={styles.rippleCircle}
                        />
                        <Title>Current results</Title>
                    </Group>

                    <Text c="dimmed">Last updated on 05/03</Text>
                </Stack>

                <Text>
                    <Text span c="blue" fw={700} fz={40}>
                        287
                    </Text>{" "}
                    active participants
                </Text>
            </Group>

            <Divider />

            <PaperContainer header={"Emotional Wellbeing Over Time"}
                            belowHeader={"Average daily emotional wellbeing score across groups. 0 = feeling very bad, 100 = feeling very good."}
                            topRight={makeGroupDropdown(wellbeingGroup, setWellbeingGroup)}
            >
                <AreaChart
                    p="md"
                    h={350}
                    data={emotionalWellbeing}
                    dataKey="date"
                    series={getSeriesForGroup(wellbeingGroup)}
                    curveType="natural"
                    tickLine="none"
                    withLegend
                    legendProps={{ verticalAlign: 'bottom' }}
                />
            </PaperContainer>

            <SimpleGrid cols={2} spacing={12}>
                <PaperContainer
                    header={"Financial situation"}
                    belowHeader={"How strongly did your financial situation affect your emotions in the last two weeks?"}
                    topRight={makeGroupDropdown(financialGroup, setFinancialGroup)}
                >
                    <Stack mt={16}>
                        {financialBars.map((bar) => (
                            <Group key={bar.label} align="center" gap="sm">
                                <Text size="sm" w={120}>{bar.label}</Text>
                                <Progress.Root size="xl" style={{ flex: 1 }}>
                                    <Progress.Section value={bar.value} color={bar.color}>
                                        <Progress.Label>{bar.value}%</Progress.Label>
                                    </Progress.Section>
                                </Progress.Root>
                            </Group>
                        ))}
                    </Stack>
                </PaperContainer>

                <PaperContainer header={"Current affairs"}
                                belowHeader={"How strongly did current events affect your emotions in the last two weeks?"}
                                topRight={makeGroupDropdown(currentAffairsGroup, setCurrentAffairsGroup)}
                >
                    <Stack mt={16}>
                        {currentAffairsBars.map((bar) => (
                            <Group key={bar.label} align="center" gap="sm">
                                <Text size="sm" w={120}>{bar.label}</Text>
                                <Progress.Root size="xl" style={{ flex: 1 }}>
                                    <Progress.Section value={bar.value} color={bar.color}>
                                        <Progress.Label>{bar.value}%</Progress.Label>
                                    </Progress.Section>
                                </Progress.Root>
                            </Group>
                        ))}
                    </Stack>
                </PaperContainer>

                <PaperContainer header={"Emotion of the day"}
                                belowHeader={"Most common reported daily emotion. Measured daily."}
                >
                    <Text>Hello</Text>
                </PaperContainer>

                <PaperContainer header={"Weekend effect"}
                                belowHeader={"Bars above zero = feel better on weekends. Bars below = feel worse. Scale: –7 to +7 points."}
                >
                    <Text>Hello</Text>
                </PaperContainer>

                <PaperContainer header={"Worry Levels Over Time"}
                                belowHeader={"How worried were participants today? Tracked daily across groups."}
                >
                    <Text>Hello</Text>
                </PaperContainer>
            </SimpleGrid>
        </Stack>
    );
}

export default Dashboard;