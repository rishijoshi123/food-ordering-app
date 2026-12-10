module.exports = function (api) {
    api.cache(true);
    return {
        presets: [
            ["babel-preset-expo", {
                jsxImportSource: "nativewind",
                // zustand v5 middleware uses `import.meta`, which breaks the classic-script web bundle.
                unstable_transformImportMeta: true,
            }],
            "nativewind/babel",
        ],
    };
};
