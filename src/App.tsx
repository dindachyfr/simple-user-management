import { ChakraProvider, defaultSystem } from "@chakra-ui/react"
import { Provider as ReduxProvider } from "react-redux"
import { store } from "./redux/store"

import Router from "./router"

function App() {
  return (
    <ChakraProvider value={defaultSystem}>
      <ReduxProvider store={store}>
        <Router />
      </ReduxProvider>
    </ChakraProvider>
  )
}

export default App
