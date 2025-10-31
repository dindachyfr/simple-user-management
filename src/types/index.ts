export type UserForm = {
  name: string
  username: string
  email: string
  address?: {
    street?: string
    suite?: string
    city?: string
  }
  phone?: string
}

export type User = Omit<UserForm, "address"> & {
  id: number
  address?: UserForm["address"] & {
    zipcode?: string
    geo?: {
      lat: string
      lng: string
    }
  }
  company?: {
    name: string
    catchPhrase: string
    bs: string
  }
  profilePicture?: string
}
