
import {
  Badge,
  Button,
  Card,
  Container,
  Grid,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Divider,
} from '@mantine/core'

function LandingPage() {
  return (
    <Container size="lg" py="xl">

      {/* Hero Section */}
      <Stack align="center" gap="md" py={80}>
        <Badge color="green" size="lg">
          Team 4 Project
        </Badge>

        <Title order={1} ta="center" size={48}>
          Welcome to Middle-Man Solutions
        </Title>

        <Text c="dimmed" size="lg" ta="center" maw={650}>
          Check, Frontend is up and running. This is a placeholder landing
          page designed to demonstrate the layout, spacing, typography,
          responsiveness, and scrolling behavior of our application.
        </Text>

        <Group>
          <Button size="lg">Get Started</Button>
          <Button size="lg" variant="default">
            Learn More
          </Button>
        </Group>
      </Stack>

      <Divider my="xl" />

      {/* About Section */}
      <Stack gap="md" py="xl">
        <Title order={2}>About Our Project</Title>

        <Text>
          Welcome to our application! Middle-Man Solutions is a project
          designed to demonstrate a modern web application built with
          React and Mantine. Our goal is to create an intuitive and
          accessible experience for users while maintaining a clean
          and consistent interface.
        </Text>

        <Text>
          Throughout this application, users will be able to explore
          courses, practice their skills, participate in competitions,
          and track their progress. Each section is designed to provide
          a different experience while maintaining a unified design.
        </Text>

        <Text>
          This section contains placeholder text to help test paragraph
          spacing, text wrapping, and page height. As development
          progresses, this content can be replaced with actual project
          descriptions and information.
        </Text>
      </Stack>

      {/* Features Section */}
      <Stack gap="lg" py="xl">
        <Title order={2} ta="center">
          What We Offer
        </Title>

        <Text c="dimmed" ta="center">
          Explore some of the features available in our application.
        </Text>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">

          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Badge color="blue" mb="sm">
              Learning
            </Badge>
            <Title order={3}>Courses</Title>
            <Text c="dimmed" mt="sm">
              Browse a collection of educational courses designed to
              help users develop new skills and expand their knowledge.
            </Text>
            <Button variant="light" fullWidth mt="lg">
              Explore Courses
            </Button>
          </Card>

          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Badge color="green" mb="sm">
              Development
            </Badge>
            <Title order={3}>Practice</Title>
            <Text c="dimmed" mt="sm">
              Improve your abilities through interactive exercises,
              practice problems, and activities designed to challenge
              your understanding.
            </Text>
            <Button variant="light" fullWidth mt="lg">
              Start Practicing
            </Button>
          </Card>

          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Badge color="orange" mb="sm">
              Competition
            </Badge>
            <Title order={3}>Competitions</Title>
            <Text c="dimmed" mt="sm">
              Challenge yourself against other participants and see
              how your skills compare through competitive activities.
            </Text>
            <Button variant="light" fullWidth mt="lg">
              View Competitions
            </Button>
          </Card>

        </SimpleGrid>
      </Stack>

      <Divider my="xl" />

      {/* Statistics Section */}
      <Stack gap="lg" py="xl">
        <Title order={2} ta="center">
          Project Statistics
        </Title>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }}>
          {[
            { value: '150+', label: 'Available Courses' },
            { value: '2,500+', label: 'Active Users' },
            { value: '75+', label: 'Practice Exercises' },
            { value: '30+', label: 'Competitions' },
          ].map((stat) => (
            <Card key={stat.label} withBorder radius="md" padding="lg">
              <Title order={2} ta="center" c="green">
                {stat.value}
              </Title>
              <Text c="dimmed" ta="center" mt="xs">
                {stat.label}
              </Text>
            </Card>
          ))}
        </SimpleGrid>
      </Stack>

      {/* More Filler Content */}
      <Stack gap="md" py="xl">
        <Title order={2}>Our Mission</Title>

        <Text>
          Our mission is to create an engaging platform that makes
          learning and skill development accessible to everyone.
          We believe that combining structured learning with practical
          exercises and friendly competition can help users achieve
          their goals.
        </Text>

        <Text>
          Technology continues to evolve, and with it comes the need
          for continuous learning. Our platform aims to provide users
          with the tools and resources they need to stay curious,
          explore new ideas, and improve their abilities.
        </Text>

        <Text>
          We also recognize the importance of community. By allowing
          users to participate in competitions and compare progress,
          we hope to create an environment that encourages collaboration,
          motivation, and personal growth.
        </Text>
      </Stack>

      {/* Placeholder Grid */}
      <Stack gap="lg" py="xl">
        <Title order={2}>Additional Information</Title>

        <Grid>
          {Array.from({ length: 6 }).map((_, index) => (
            <Grid.Col key={index} span={{ base: 12, sm: 6 }}>
              <Card withBorder padding="lg" radius="md">
                <Title order={4}>
                  Placeholder Section {index + 1}
                </Title>
                <Text c="dimmed" mt="sm">
                  This is additional filler content used to test
                  scrolling, spacing, card layouts, and responsive
                  behavior. Each section provides additional vertical
                  space to simulate a more complete application.
                </Text>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      </Stack>

      {/* Bottom Call to Action */}
      <Card
        withBorder
        radius="lg"
        padding="xl"
        my="xl"
        bg="var(--mantine-color-body)"
      >
        <Stack align="center" gap="md">
          <Title order={2} ta="center">
            Ready to Get Started?
          </Title>

          <Text c="dimmed" ta="center" maw={500}>
            Explore the application, discover available features,
            and start making progress today.
          </Text>

          <Button size="lg">
            Get Started
          </Button>
        </Stack>
      </Card>

      {/* Footer */}
      <Divider my="xl" />

      <Stack align="center" py="lg" gap="xs">
        <Title order={4}>Middle-Man Solutions</Title>
        <Text size="sm" c="dimmed">
          Team 4 | Frontend Development Project
        </Text>
        <Text size="xs" c="dimmed">
          © 2026 Middle-Man Solutions. All rights reserved.
        </Text>
      </Stack>

    </Container>
  )
}

export default LandingPage
