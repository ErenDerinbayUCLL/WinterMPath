import {Badge, Button, Divider, Group, Image, Stack, Text, Title} from "@mantine/core";
import { AreaChart } from '@mantine/charts';
import {chartData} from "../util/data";
import PaperContainer from "./shared/PaperContainer";

export const Dashboard = () => {
    return (
        <Stack p={50} pl={300} pr={300}>
            <Group justify="space-between" bg="lightBlue.1">
                <Stack gap={0}>
                    <Title>Current results</Title>
                    <Text c="dimmed">Last updated on 05/03</Text>
                </Stack>

                <Text><Text span c="blue" fw={700} fz={40}>287</Text> active participants</Text>
            </Group>

            <Divider />

            <PaperContainer header={"Emotional Wellbeing Over Time"}>
                <Text c="dimmed" size="sm">Average daily emotional wellbeing score across groups. 0 = feeling very bad, 100 = feeling very good.</Text>
                <AreaChart
                    p="md"
                    h={350}
                    data={chartData}
                    dataKey="date"
                    series={[
                        { name: 'easy', label: 'Easy to get by', color: 'indigo.6' },
                        { name: 'difficult', label: 'Difficult to get by', color: 'blue.6' },
                    ]}
                    curveType="natural"
                    tickLine="none"
                    withLegend
                    legendProps={{ verticalAlign: 'bottom' }}
                />
            </PaperContainer>
        </Stack>
    );
}

export default Dashboard;