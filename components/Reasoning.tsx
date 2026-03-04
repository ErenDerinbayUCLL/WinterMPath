import { Group, Stack, Text, Box, Paper } from "@mantine/core";

export const Reasoning = () => {
    const sideInfo = [
        {
            number: "01",
            title: "You shape the findings",
            desc: "Your daily responses directly influence the charts and trends shown on this page — the data is only meaningful because of participants like you."
        },
        {
            number: "02",
            title: "See your impact live",
            desc: "The dashboard above updates regularly so you can see how collective mood shifts over time — your contribution is visible in real time."
        },
        {
            number: "03",
            title: "One year, one picture",
            desc: "Consistent participation is crucial. Even a few minutes per day over the year creates an unprecedented portrait of collective wellbeing in Belgium."
        }
    ];

    return (
        <Group
            p={64}
            justify="space-around"
            align="center"
            style={{ borderBottom: "1px solid #1d6ab1" }}
            bg="blue.9"
        >
            {/* Left: Main copy */}
            <Stack w="48%" gap={32}>
                <Stack gap={16}>
                    <Group gap={10} align="center">
                        <Box
                            style={{
                                width: 28,
                                height: 1,
                                backgroundColor: "#79abE5",
                            }}
                        />
                        <Text
                            size="xs"
                            c="blue.3"
                            fw={500}
                            style={{ letterSpacing: "0.12em", textTransform: "uppercase" }}
                        >
                            Why this research?
                        </Text>
                    </Group>

                    <Text
                        fz={52}
                        c="white"
                        fw={700}
                        style={{
                            fontFamily: "'Georgia', serif",
                            lineHeight: 1.0,
                            letterSpacing: -1.5,
                        }}
                    >
                        Understanding a generation under pressure
                    </Text>
                </Stack>

                {/* Divider */}
                <Box style={{ height: 1, backgroundColor: "#155287" }} />

                <Stack gap={20}>
                    <Text c="blue.3" lh={1.75} size="sm">
                        The importance of mental wellbeing in the current societal context cannot be overstated. While the subject has received exceptional academic and medical attention for years, the current state of affairs brings{" "}
                        <Text span c="white" fw={600}>
                            unique challenges
                        </Text>{" "}
                        — inflation, war, energy insecurity — that intersect in new ways.
                    </Text>
                    <Text c="blue.3" lh={1.75} size="sm">
                        Crises on a global scale affect everyone differently, and it's the full span of these effects that we intend to examine. With{" "}
                        <Text span c="white" fw={600}>
                            m-Path
                        </Text>{" "}
                        — a validated tool for ambulatory emotional and mental assessments — we track a large group of Flemish citizens in various social and financial situations throughout the year.
                    </Text>
                    <Text c="blue.3" lh={1.75} size="sm">
                        Daily measurements allow us to{" "}
                        <Text span c="white" fw={600}>
                            directly link emotional fluctuations to global or personal events,
                        </Text>{" "}
                        and through advanced data analysis we can understand how these crises manifest in the Flemish psyche.
                    </Text>
                    <Text c="blue.3" lh={1.75} size="sm">
                        This study also investigates citizens'{" "}
                        <Text span c="white" fw={600}>
                            vision of the future.
                        </Text>{" "}
                        The "wisdom of the crowd" may generate predictions that offer an additional voice in debates typically reserved for experts only.
                    </Text>
                </Stack>
            </Stack>

            {/* Right: Info cards */}
            <Stack w="34%" align="space-around" pt={8}>
                {sideInfo.map((info, index) => (
                    <Paper
                        key={index}
                        p="lg"
                        style={{
                            backgroundColor: "rgba(21, 82, 135, 0.25)",
                            border: "1px solid #1d6ab1",
                            borderRadius: 8,
                            backdropFilter: "blur(4px)",
                        }}
                    >
                        <Stack gap={12}>
                            <Group justify="space-between" align="flex-start">
                                <Text
                                    fz={20}
                                    c="blue.4"
                                    fw={700}
                                    style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}
                                >
                                    {info.title}
                                </Text>
                                <Text
                                    fz={32}
                                    c="blue.7"
                                    fw={700}
                                    style={{
                                        fontFamily: "'Georgia', serif",
                                        lineHeight: 1,
                                        opacity: 0.6,
                                    }}
                                >
                                    {info.number}
                                </Text>
                            </Group>

                            <Box style={{ height: 1, backgroundColor: "#1d6ab1" }} />

                            <Text c="blue.2" size="sm" lh={1.65}>
                                {info.desc}
                            </Text>
                        </Stack>
                    </Paper>
                ))}
            </Stack>
        </Group>
    );
};

export default Reasoning;