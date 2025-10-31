import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  Image,
  Menu,
  Portal,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react"
import { GoKebabHorizontal } from "react-icons/go"
import { CiEdit, CiTrash } from "react-icons/ci"
import type { User } from "@/types"
import ModalWrapper from "./modalWrapper"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { setId, remove } from "@/redux/services/user/userSlice"
import { selectDetailUser } from "@/redux/services/user/userSelector"

const Card = ({ data, onOpen }: { data: User; onOpen: () => void }) => {
  const user = useAppSelector(selectDetailUser)
  const dispatch = useAppDispatch()
  const { open: openDelete, onOpen: onOpenDelete, onClose: onCloseDelete } = useDisclosure()

  return (
    <>
      <Flex
        w="100%"
        border="solid 1px"
        p="1rem"
        alignItems={"center"}
        justifyContent={"space-between"}
        borderRadius=".25rem"
        borderColor="gray.200"
        _hover={{ boxShadow: "md" }}
        gap={4}
      >
        <HStack gap="1rem">
          <Box w={{ lg: "4rem" }} h={{ lg: "4rem" }}>
            <Image
              src={data.profilePicture}
              style={{
                objectFit: "cover",
              }}
              borderRadius={"full"}
              alt=""
            />
          </Box>
          <Box>
            <Text textAlign={"left"}>{data.name}</Text>
            <Text fontSize={".8rem"} color="gray">
              {data.address?.suite}, {data.address?.city}
            </Text>
          </Box>
        </HStack>
        <Menu.Root>
          <Menu.Trigger asChild>
            <Button
              bg="white"
              borderColor={"blue.500"}
              color="blue.500"
              _hover={{ bg: "blue.500", borderColor: "blue.500", color: "white" }}
            >
              <Icon as={GoKebabHorizontal} />
            </Button>
          </Menu.Trigger>
          <Portal>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.Item
                  value="edit"
                  onClick={() => {
                    dispatch(setId(data.id))
                    onOpen()
                  }}
                >
                  <CiEdit /> Edit
                </Menu.Item>
                <Menu.Item
                  value="delete"
                  onClick={() => {
                    dispatch(setId(data.id))
                    onOpenDelete()
                  }}
                >
                  <CiTrash /> Delete
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Flex>

      {/* delete modal */}
      <ModalWrapper
        size="sm"
        modalHeader={
          <Text textAlign={"center"} fontSize={"1rem"}>
            Remove user
          </Text>
        }
        isOpen={openDelete}
        onClose={onCloseDelete}
        modalFooter={
          <Flex justifyContent={"flex-end"} gap="1rem" alignItems={"center"} w="100%">
            <Button onClick={onCloseDelete} variant={"ghost"}>
              Close
            </Button>
            <Button
              bg="red.600"
              borderColor={"transparent"}
              color="white"
              onClick={() => {
                if (user) dispatch(remove(user?.id))
                onCloseDelete()
              }}
            >
              Delete
            </Button>
          </Flex>
        }
      >
        <VStack
          display="flex"
          gap=".5rem"
          marginBottom="1rem"
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Box w={{ lg: "4rem" }} h={{ lg: "4rem" }} borderRadius={"full"}>
            <Image
              src={user?.profilePicture}
              style={{
                objectFit: "cover",
              }}
              borderRadius={"full"}
              alt=""
            />
          </Box>
          <Text fontWeight={"bold"}>{user?.name}</Text>
        </VStack>
        <Text>Please confirm to remove user from the list.</Text>
      </ModalWrapper>
    </>
  )
}

export default Card
