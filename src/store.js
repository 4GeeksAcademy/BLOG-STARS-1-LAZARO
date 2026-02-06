// 1. Estado Inicial
export const initialStore = () => {
  return {
    message: null,
    favorites: {}, 
    todos: [
      { id: 1, title: "Make the bed", background: null },
      { id: 2, title: "Do my homework", background: null }
    ]
  };
};

// 2. El Reducer
export default function storeReducer(state, action) {
  switch (action.type) {
    case 'add_favorite':
      return {
        ...state,
        favorites: {
          ...state.favorites,
          [action.payload.id]: action.payload.name
        }
      };

    case 'remove_favorite': {
      // Usamos llaves {} para crear un bloque de alcance local y evitar conflictos
      const newFavorites = { ...state.favorites };
      delete newFavorites[action.payload];

      return {
        ...state,
        favorites: newFavorites
      };
    }

    default:
      return state;
  }
}