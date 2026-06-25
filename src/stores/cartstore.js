import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [],
  }),

  getters: {
    totalprice: (state) => {
      return state.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      );
    },
  },

  actions: {
    addToCart(product) {
      const exist = this.items.find(
        (item) => item.id === product.id
      );

      if (exist) {
        exist.quantity++;
      } else {
        this.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    removeItem(id) {
      this.items = this.items.filter(
        (item) => item.id !== id
      );
    },

    incresmentItem(id) {
      const item = this.items.find(
        (item) => item.id === id
      );

      if (item) {
        item.quantity++;
      }
    },

    decresment(id) {
      const item = this.items.find(
        (item) => item.id === id
      );

      if (item) {
        if (item.quantity > 1) {
          item.quantity--;
        } else {
          this.removeItem(id);
        }
      }
    },
  },
});