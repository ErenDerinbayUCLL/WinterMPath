import React from 'react';
import {Badge, Divider, Group, Paper, Text, Title} from '@mantine/core';

interface Props {
    header: string;
    belowHeader?: string;
    children: React.ReactNode;
    topRight?: React.ReactNode;
}

const PaperContainer: React.FC<Props> = ({ header, belowHeader, children, topRight }) => (
    <Paper radius="sm" withBorder p="md" shadow="xs" bg="lightBlue.2">
        {/* Header */}
        <Group justify="space-between" align="center" pb={4}>
            <Text size="sm" c="blue" fw={200}>
                {header.toUpperCase()}
            </Text>
            {topRight && topRight}
        </Group>

        {/* Below header */}
        {belowHeader && (
            <Text c="dimmed" size="sm">{belowHeader}</Text>
        )}

        {/* Content */}
        {children}
    </Paper>
);

export default PaperContainer;
