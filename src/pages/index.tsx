import "@/App.css"
import {
  Container,
  Text,
  Spinner,
  Box,
  Flex,
  Button,
  InputGroup,
  Grid,
  GridItem,
  Field,
  Input,
  VStack,
  useDisclosure,
} from "@chakra-ui/react"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { useGetUsersQuery } from "@/redux/services/user/userApi"
import { add, set, setId, setQuery, update } from "@/redux/services/user/userSlice"
import { useEffect } from "react"
import type { User, UserForm } from "@/types"
import { LiaSearchSolid } from "react-icons/lia"
import { selectDetailUser, selectFilteredUsers } from "@/redux/services/user/userSelector"
import Card from "@/component/card"
import ModalWrapper from "@/component/modalWrapper"
import { useForm } from "react-hook-form"

const Main = () => {
  const { data: fetchedUsers, isLoading } = useGetUsersQuery()
  const users = useAppSelector(selectFilteredUsers)
  const user = useAppSelector(selectDetailUser)

  const dispatch = useAppDispatch()

  const { open, onOpen, onClose } = useDisclosure()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UserForm>()

  const submitData = handleSubmit((data) => {
    if (user) dispatch(update({ ...data, id: user.id }))
    else dispatch(add(data))
    onClose()
  })

  useEffect(() => {
    if (open) {
      if (user) reset(user)
      else
        reset({
          name: "",
          username: "",
          email: "",
          address: {
            street: "",
            suite: "",
            city: "",
          },
          phone: "",
        })
    }
  }, [reset, user, open])

  useEffect(() => {
    if (fetchedUsers?.length) dispatch(set(fetchedUsers))
  }, [fetchedUsers, dispatch])

  if (isLoading) {
    return (
      <Container
        fluid
        display={"flex"}
        minH={"100vh"}
        justifyContent={"center"}
        alignItems={"center"}
        colorPalette={"blue"}
      >
        <Spinner color="colorPalette.600" />
        <Text ps="1rem" color="colorPalette.600">
          Loading...
        </Text>
      </Container>
    )
  }

  return (
    <>
      <Container
        fluid
        p={0}
        minH="100vh"
        bg="blue.50"
        display={"flex"}
        flexDir={"column"}
        alignItems={"center"}
      >
        <Box
          bg={{ lg: "white" }}
          w={{ lg: "80%", base: "100%" }}
          margin={{ lg: "2rem", base: "0" }}
          p={{ lg: "2rem", base: "1rem" }}
          borderRadius={".5rem"}
          minH={"80%"}
        >
          <Flex
            flexDirection={{ md: "row", base: "column" }}
            w="100%"
            my="1rem"
            justifyContent="space-between"
          >
            <InputGroup
              startElement={<LiaSearchSolid />}
              w={{ lg: "50%", base: "100%" }}
              mb={{ base: "1rem", md: 0 }}
            >
              <Input
                id="search"
                placeholder="Find User"
                borderRadius={".25rem"}
                onChange={(e) => {
                  dispatch(setQuery(e.target.value))
                }}
                borderColor="blue.500"
              />
            </InputGroup>
            <Flex gap="1rem" w="100%" justifyContent={{ base: "center", md: "flex-end" }}>
              <Button
                bg="blue.500"
                color="white"
                onClick={() => {
                  dispatch(setId(null))
                  onOpen()
                }}
              >
                Add
              </Button>
            </Flex>
          </Flex>
          <Grid templateColumns="repeat(12, 1fr)" gap="4" my="1rem">
            {users.map((x: User, i: number) => {
              return (
                <GridItem colSpan={12} key={`card-${i}`}>
                  <Card data={x} onOpen={onOpen} />
                </GridItem>
              )
            })}
          </Grid>
        </Box>
      </Container>

      {/* add/edit form */}
      <ModalWrapper
        size="sm"
        modalHeader={<Text>{user ? "Edit User" : "Add User"}</Text>}
        isOpen={open}
        onClose={onClose}
      >
        <form onSubmit={submitData}>
          <VStack gap={4} align="stretch">
            <Field.Root>
              <Field.Label>Name</Field.Label>
              <Input {...register("name", { required: "Name is required" })} placeholder="Name" />
              {errors.name && <Text color="red.500">{errors.name.message}</Text>}
            </Field.Root>

            <Field.Root>
              <Field.Label>Username</Field.Label>
              <Input
                {...register("username", { required: "Username is required" })}
                placeholder="Username"
              />
              {errors.username && <Text color="red.500">{errors.username.message}</Text>}
            </Field.Root>

            <Field.Root>
              <Field.Label>Email</Field.Label>
              <Input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email address",
                  },
                })}
                placeholder="Email"
              />
              {errors.email && <Text color="red.500">{errors.email.message}</Text>}
            </Field.Root>

            <Field.Root>
              <Field.Label>Street</Field.Label>
              <Input {...register("address.street")} placeholder="Street" />
            </Field.Root>

            <Field.Root>
              <Field.Label>Suite</Field.Label>
              <Input {...register("address.suite")} placeholder="Suite" />
            </Field.Root>

            <Field.Root>
              <Field.Label>City</Field.Label>
              <Input {...register("address.city")} placeholder="City" />
            </Field.Root>

            <Field.Root>
              <Field.Label>Phone</Field.Label>
              <Input {...register("phone")} placeholder="Phone" />
            </Field.Root>

            <Box display="flex" justifyContent="flex-end" gap={3}>
              <Button variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" bg="blue.500">
                {user ? "Update" : "Create"}
              </Button>
            </Box>
          </VStack>{" "}
        </form>
      </ModalWrapper>
    </>
  )
}

export default Main
