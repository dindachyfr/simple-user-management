import React from "react"
import {
  DialogBackdrop,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogPositioner,
  DialogRoot,
} from "@chakra-ui/react"

interface ModalWrapperProps {
  id?: string
  size?: "sm" | "md" | "lg" | "xl" | "full"
  isOpen: boolean
  isCentered?: boolean
  onClose: () => void
  modalHeader?: React.ReactNode
  modalFooter?: React.ReactNode
  children: React.ReactNode
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({
  id,
  size = "xl",
  isOpen,
  onClose,
  modalHeader,
  modalFooter,
  children,
}) => {
  return (
    <DialogRoot open={isOpen} onOpenChange={onClose} size={size}>
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent id={id} mx="2" rounded="md">
          <DialogCloseTrigger />
          {modalHeader && <DialogHeader>{modalHeader}</DialogHeader>}
          <DialogBody>{children}</DialogBody>
          {modalFooter && (
            <>
              <DialogFooter>{modalFooter}</DialogFooter>
            </>
          )}
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  )
}

export default ModalWrapper
