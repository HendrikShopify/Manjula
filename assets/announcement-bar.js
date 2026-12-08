/**
 * Announcement bar: rotates its messages one by one (sections/announcement-bar.liquid).
 * [data-announcement-message]  one message; the hidden ones carry [data-hidden], aria-hidden and tabindex="-1" on a link.
 * [data-leaving]  on the message that just left: it moves up and out (the others wait below), removed after 700ms.
 * data-interval (ms, default 4000): time per message. Pauses while hovered or while it has keyboard focus.
 * Only loaded when there is more than one message.
 */
class AnnouncementBar extends BaseComponent {
    init() {
        this.messages = this.$$('[data-announcement-message]');
        if (this.messages.length < 2) return;
        this.interval = Number(this.dataset.interval) || 4000;
        this.index = 0;
        this.paused = false;

        this.listen(this, 'pointerenter', () => (this.paused = true));
        this.listen(this, 'pointerleave', () => (this.paused = false));
        this.listen(this, 'focusin', () => (this.paused = true));
        this.listen(this, 'focusout', (event) => {
            if (!this.contains(event.relatedTarget)) this.paused = false;
        });

        this.timer = setInterval(() => {
            if (!this.paused && !document.hidden) this.show((this.index + 1) % this.messages.length);
        }, this.interval);
    }

    show(index) {
        const leaving = this.messages[this.index];
        leaving.setAttribute('data-leaving', '');
        // once it is out of sight at the top, move it back below for its next turn
        clearTimeout(this.reset);
        this.reset = setTimeout(() => leaving.removeAttribute('data-leaving'), 700);
        this.messages.forEach((message, i) => {
            const active = i === index;
            if (active) message.removeAttribute('data-leaving');
            message.toggleAttribute('data-hidden', !active);
            message.toggleAttribute('aria-hidden', !active);
            const link = message.querySelector('a');
            if (link) active ? link.removeAttribute('tabindex') : link.setAttribute('tabindex', '-1');
        });
        this.index = index;
    }

    disconnectedCallback() {
        clearInterval(this.timer);
        clearTimeout(this.reset);
        super.disconnectedCallback();
    }
}

if (!customElements.get('announcement-bar')) customElements.define('announcement-bar', AnnouncementBar);
