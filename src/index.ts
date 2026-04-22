import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

import { ToolbarButton } from '@jupyterlab/apputils';

import {
  IVoilaPreviewTracker,
  VoilaPreview
} from '@voila-dashboards/jupyterlab-preview';

/**
 * Initialization data for the voila-preview-button extension.
 */
const plugin: JupyterFrontEndPlugin<void> = {
  id: 'voila-preview-button:plugin',
  description:
    'A JupyterLab extension that adds a new button to the Voilà preview toolbar',
  autoStart: true,
  requires: [IVoilaPreviewTracker],
  activate: (app: JupyterFrontEnd, tracker: IVoilaPreviewTracker) => {
    const addButton = (panel: VoilaPreview): void => {
      const button = new ToolbarButton({
        label: 'Say Hello',
        tooltip: 'Show a greeting from the custom preview button',
        onClick: () => {
          window.alert('Hello from the Voilà preview button!');
        }
      });
      // `forEach` and `widgetAdded` can race, so dispose the extra button
      // if the toolbar already has one under this name.
      if (!panel.toolbar.addItem('voilaPreviewButton', button)) {
        button.dispose();
      }
    };

    tracker.forEach(addButton);
    tracker.widgetAdded.connect((sender, panel) => {
      addButton(panel);
    });
  }
};

export default plugin;
