import {
  Badge,
  Button,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Divider,
  ThemeIcon,
} from '@mantine/core'

import { Link } from 'react-router'

import classes from './LandingPage.module.css'

const featuredCourses = [
  {
    title: 'Introduction to Programming',
    category: 'Computer Science',
    description:
      'Learn the fundamentals of programming, problem solving, and writing your first lines of code.',
    level: 'Beginner',
    lessons: '12 Lessons',
  },
  {
    title: 'Data Structures & Algorithms',
    category: 'Computer Science',
    description:
      'Explore common data structures and algorithms while developing efficient problem-solving skills.',
    level: 'Intermediate',
    lessons: '18 Lessons',
  },
  {
    title: 'Web Development Fundamentals',
    category: 'Web Development',
    description:
      'Discover how modern websites work using HTML, CSS, JavaScript, and popular frameworks.',
    level: 'Beginner',
    lessons: '15 Lessons',
  },
]

const steps = [
  {
    title: 'Learn',
    text: 'Explore organized courses and educational materials designed to introduce new concepts and build your understanding one lesson at a time.',
  },
  {
    title: 'Practice',
    text: "Apply what you've learned through practice problems, interactive exercises, and challenges that help reinforce important concepts.",
  },
  {
    title: 'Discuss',
    text: 'Connect with other learners, ask questions, share solutions, and discuss different approaches to challenging problems.',
  },
]

function LandingPage() {
  return (
    <Container size="lg" py="xl">
      {/* Hero Section */}
      <Stack align="center" gap="lg" py={80} className={classes.hero}>
        <div/>

        <Badge variant="light" size="lg">
          Intuitive UI. Challenging problems. Neutral party.
        </Badge>

        <Title order={1} fz={{ base: 36, sm: 56 }} lh={1.1} ta="center" maw={800}>
          Learn, practice, and grow your skills{' '}
          <span className={classes.accent}>together.</span>
        </Title>

        <Text size="lg" c="dimmed" ta="center" maw={650}>
          An interactive learning platform where you can explore courses,
          solve practice problems, and connect with others to strengthen
          your understanding.
        </Text>

        <Group justify="center" mt="md" gap="sm">
          <Button
            component={Link}
            to="/courses"
            size="lg"
            className={classes.cta}
          >
            Start Learning
          </Button>

          <Button
            component={Link}
            to="/practice"
            variant="light"
            size="lg"
            className={classes.cta}
          >
            Practice Problems
          </Button>

          <Button
            component={Link}
            to="/signup"
            variant="default"
            size="lg"
            className={classes.cta}
          >
            Sign Up
          </Button>
        </Group>
      </Stack>

      <Divider my="xl" />

      {/* How It Works */}
      <Stack gap="xl" py="xl">
        <Stack align="center" gap="xs">
          <Badge variant="light">How It Works</Badge>

          <Title order={2} ta="center">
            Three steps to better understanding
          </Title>

          <Text c="dimmed" ta="center" maw={600}>
            Our platform combines structured learning, hands-on practice,
            and community discussion to help you build lasting knowledge.
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg">
          {steps.map((step, i) => (
            <Card
              key={step.title}
              withBorder
              radius="md"
              padding="xl"
              className={`${classes.card} ${classes.hoverCard}`}
            >
              <ThemeIcon size={50} radius="md" variant="light" fz="xl" fw={700}>
                {i + 1}
              </ThemeIcon>

              <Title order={3} mt="md">
                {step.title}
              </Title>

              <Text c="dimmed" mt="sm">
                {step.text}
              </Text>
            </Card>
          ))}
        </SimpleGrid>
      </Stack>

      <Divider my="xl" />

      {/* Featured Courses */}
      <Stack gap="lg" py="xl">
        <Group justify="space-between" align="center">
          <Stack gap={4}>
            <Badge variant="light" w="fit-content">
              Get Started
            </Badge>

            <Title order={2}>Featured Courses</Title>

            <Text c="dimmed">
              Explore some of the courses available on our platform.
            </Text>
          </Stack>

          <Button component={Link} to="/courses" variant="subtle">
            View All Courses →
          </Button>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {featuredCourses.map((course) => (
            <Card
              key={course.title}
              withBorder
              radius="md"
              padding="lg"
              className={`${classes.card} ${classes.hoverCard}`}
            >
              <Stack gap="sm" h="100%">
                <Badge variant="light" w="fit-content">
                  {course.category}
                </Badge>

                <Title order={3} size="h3">
                  {course.title}
                </Title>

                <Text c="dimmed" size="sm">
                  {course.description}
                </Text>

                <Divider mt="auto" />

                <Group justify="space-between">
                  <Text size="xs" c="dimmed">
                    {course.level}
                  </Text>

                  <Text size="xs" c="dimmed">
                    {course.lessons}
                  </Text>
                </Group>

                <Button
                  component={Link}
                  to="/courses"
                  variant="light"
                  fullWidth
                  mt="xs"
                  className={classes.cta}
                >
                  Explore Course
                </Button>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Stack>

      <Divider my="xl" />

      {/* Bottom Call to Action */}
      <Card
        withBorder
        radius="lg"
        padding="xl"
        my="xl"
        className={classes.card}
      >
        <Stack align="center" gap="md">
          <Title order={2} ta="center">
            Start learning <span className={classes.accent}>today.</span>
          </Title>

          <Text c="dimmed" ta="center" maw={550}>
            Whether you're learning something new or strengthening
            existing skills, there's always an opportunity to improve.
            Join our learning community and get started.
          </Text>

          <Group>
            <Button
              component={Link}
              to="/signup"
              size="lg"
              className={classes.cta}
            >
              Create an Account
            </Button>

            <Button
              component={Link}
              to="/courses"
              variant="default"
              size="lg"
              className={classes.cta}
            >
              Browse Courses
            </Button>
          </Group>
        </Stack>
      </Card>

      {/* Footer */}
      <Divider my="xl" />

      <Stack align="center" py="lg" gap="xs">
        <Title order={4}>Middle-Man Solutions</Title>

        <Text size="sm" c="dimmed">
          Team 4 | Learn. Practice. Discuss.
        </Text>

        <Text size="xs" c="dimmed">
          © 2026 Middle-Man Solutions. All rights reserved.
        </Text>
      </Stack>
    </Container>
  )
}

export default LandingPage
