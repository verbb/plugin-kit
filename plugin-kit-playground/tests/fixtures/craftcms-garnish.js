/** Stands in for Craft 6's `@craftcms/garnish`. Each set of layers works as Craft's own does. */
const createLayers = () => {
    const layers = [document.body];

    return {
        get layer() {
            return layers.length - 1;
        },
        get top() {
            return layers.at(-1);
        },
        addLayer: (container) => layers.push(container),
        getLayerIndex: (container) => (layers.includes(container) ? layers.indexOf(container) : undefined),
        removeLayer: (container) => layers.splice(container ? layers.indexOf(container) : layers.length - 1, 1),
    };
};

export const Garnish = { uiLayerManager: createLayers() };

// Craft's Yii adapter has a Garnish of its own, and without it both are the same one.
window.Garnish = new URLSearchParams(location.search).has('adapter') ? { uiLayerManager: createLayers() } : Garnish;
window.topLayers = () => [Garnish, window.Garnish].map(({ uiLayerManager }) => uiLayerManager.top.localName);
window.layerCounts = () => [Garnish, window.Garnish].map(({ uiLayerManager }) => uiLayerManager.layer);
window.pushSlideouts = () => new Set([Garnish, window.Garnish]).forEach(({ uiLayerManager }) => uiLayerManager.addLayer(document.createElement('section')));
