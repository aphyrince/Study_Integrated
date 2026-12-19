// animations/presets.ts

export const springPresets = {
    gentle: {
        damping: 20,
        stiffness: 120,
    },

    snappy: {
        damping: 15,
        stiffness: 200,
    },

    bouncy: {
        damping: 8,
        stiffness: 180,
    },
};

// scale.value = withSpring(
//   0.95,
//   springPresets.snappy
// );
