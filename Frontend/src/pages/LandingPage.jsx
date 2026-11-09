import { Button, Container, Text, Title } from '@mantine/core'

function LandingPage() {
  return (
    <Container py="xl">
      <Title order={1}>Team 4</Title>
      <Text c="dimmed" mb="md">
        Check, Frontend is up and running
      </Text>
      <Button>Button</Button>
    </Container>
  )
}

export default LandingPage
