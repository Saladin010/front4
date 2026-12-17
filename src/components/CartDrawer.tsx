import { AnimatePresence, motion } from 'framer-motion';
import { EASE_OUT_CRISP } from '@/motion';

export interface CartItem {
  id: string;
  title: string;
  price: string;
  image?: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export function CartDrawer({ open, items, onClose, onRemove }: CartDrawerProps) {
  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65"
          />
          <motion.aside
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: EASE_OUT_CRISP }}
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-axiom-muted bg-axiom-bg p-6 text-axiom-text"
          >
            <div>
              <div className="flex items-center justify-between border-b border-axiom-muted pb-4">
                <h2 className="type-heading-sm">YOUR BAG ({items.reduce((s, i) => s + i.quantity, 0)})</h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="type-micro border border-axiom-muted px-3 py-1.5 hover:bg-axiom-surface"
                >
                  CLOSE
                </button>
              </div>

              {items.length === 0 ? (
                <p className="type-body-md mt-8 text-axiom-muted">YOUR BAG IS CURRENTLY EMPTY.</p>
              ) : (
                <ul className="mt-4 flex flex-col gap-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 border border-axiom-muted p-3"
                    >
                      <div className="flex items-center gap-3">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-14 w-14 border border-axiom-muted object-cover"
                          />
                        ) : null}
                        <div>
                          <p className="type-body-md text-axiom-text">{item.title}</p>
                          <p className="type-micro mt-1 text-axiom-muted">
                            QTY {item.quantity} · {item.price}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="type-micro text-axiom-muted hover:text-axiom-text"
                      >
                        REMOVE
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="type-label-compact h-12 w-full bg-axiom-text text-axiom-bg hover:bg-axiom-text/90"
            >
              CONTINUE SHOPPING
            </button>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
