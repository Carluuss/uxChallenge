import Button from "../Button/Button";
import * as S from "./styles"

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onCheckout: () => void;
};

const CartModal: React.FC<Props> = ({ isOpen, onClose, items, onCheckout }) => {
  if (!isOpen) return null;

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <S.Overlay onClick={onClose}>
      <S.Modal>
        <S.Items>
          {items.length > 0 ? (
            items.map((item) => (
              <S.Item key={item.id}>
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
              </S.Item>
            ))
          ) : (
            <p>Seu carrinho está vazio.</p>
          )}
        </S.Items>

        <S.Footer>
          <p>
            Total: <strong>R$ {total.toFixed(2)}</strong>
          </p>
          <S.Actions>
            <button onClick={onClose}>Fechar</button>
            <Button background="green" color="white" onClick={onCheckout} disabled={items.length === 0}>
              Finalizar Compra
            </Button>
          </S.Actions>
        </S.Footer>
      </S.Modal>
    </S.Overlay>
  );
};

export default CartModal;