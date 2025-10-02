import { Container } from './components/Container'
import { Aside } from './components/Aside'
import { Searchinput } from './components/Searchinput'
import { Main } from './components/Main'
import { Typography } from './components/Typography'

import Card from './components/Card'
import { DailyBudget } from './components/DailyBuget'

function App() {

  return (
    <Container>
      <Aside />
      <Main>
        <Searchinput />
        <div>
          <Typography variante='h1'>
            Olá, Victor!
          </Typography>
        </div>
        <div>
          <Typography variante='body'>
            Veja como estão suas finanças hoje.
          </Typography>
        </div>
        <section>
          <Card>
            <Card.Header>
              Orçamento diário disponivel:
            </Card.Header>
            <Card.body>
              <DailyBudget value={1500} />
            </Card.body>
          </Card>
        </section>
      </Main>
    </Container>
  )
}

export default App
