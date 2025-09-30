class Item {
  name: string
  price: number
  description: string
  id: string
  image: string

  constructor(
    name: string,
    price: number,
    description: string,
    id: string,
    image: string
  ) {
    this.name = name
    this.description = description
    this.price = price
    this.id = id
    this.image = image
  }
}

export default Item
