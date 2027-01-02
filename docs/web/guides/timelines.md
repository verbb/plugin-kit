# Timelines

A timeline is a list of events joined by a line, such as the history of a record. It's a stylesheet for markup your templates render, with no custom element or JavaScript, so it works in Twig and in content Craft loads into a slideout.

## Load the Styles

Import the timeline beside the tokens it uses. It isn't part of `plugin-kit.css`.

```ts
import '@verbb/plugin-kit-web/plugin-kit.css';
import '@verbb/plugin-kit-web/styles/timeline.css';
```

These are page styles, so they don't reach markup inside another component's shadow root.

## Markup

Use an ordered list with one `pk-timeline__item` per event. The details and date are optional.

<ComponentPreview src="./examples/timeline.preview.web.ts" />

In Twig, `iconSvg()` gives you Craft's icons:

```twig
<ol class="pk-timeline">
    {% for event in history %}
        <li class="pk-timeline__item pk-timeline__item--{{ event.tone }}">
            <span class="pk-timeline__icon" aria-hidden="true">{{ iconSvg(event.icon) }}</span>
            <div class="pk-timeline__body">
                <p class="pk-timeline__title">{{ event.title }}</p>
                <p class="pk-timeline__details">{{ event.details }}</p>
            </div>
            <time class="pk-timeline__date" datetime="{{ event.date|atom }}">{{ event.date|date('short') }}</time>
        </li>
    {% endfor %}
</ol>
```

The icon is decorative, so hide it from assistive technology and say what happened in the title.

## Colours

Pick a colour by what the event means, so the same kind of event looks the same on every screen. Without a colour class, the icon is grey.

| Class | Use it for |
| --- | --- |
| `pk-timeline__item--teal` | Done or allowed, such as approved, granted or restored |
| `pk-timeline__item--blue` | Created or edited |
| `pk-timeline__item--amber` | Waiting or paused |
| `pk-timeline__item--red` | Removed or refused |
| `pk-timeline__item--violet` | Marked as spam |
| `pk-timeline__item--yellow` | A note someone left |

Colour isn't announced, so don't rely on it to tell two events apart.

## Classes

| Class | Description |
| --- | --- |
| `pk-timeline` | The list. |
| `pk-timeline__item` | One event, with the line to the next. |
| `pk-timeline__icon` | The circle around an SVG icon. |
| `pk-timeline__body` | The text beside the icon, for the title, details and anything else, such as a note. |
| `pk-timeline__title` | What happened. |
| `pk-timeline__details` | A smaller, quieter line under the title. |
| `pk-timeline__date` | The date at the end of the row. |
