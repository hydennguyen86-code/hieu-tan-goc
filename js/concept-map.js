/* A labelled relationship is part of the reading order. Lines are decorative. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function render(spec) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var nodes = spec.nodes;
    var map = h('figure.concept-map', { 'data-map': spec.type }, [
      bi(spec.title, 'figcaption', 'cm-heading')
    ]);

    function card(node) {
      var skill = node.skill && KL.today && KL.today.skill(node.skill);
      var profile = skill && KL.store && KL.store.active();
      var linked = skill && profile && KL.today.coursesOf(profile).indexOf(skill.course) >= 0;
      var picture;
      if (node.svg) {
        picture = h('span.cm-picture', { 'aria-hidden': 'true' });
        picture.innerHTML = node.svg; // Static, trusted illustrations from the lesson only.
      }
      return h(linked ? 'a.cm-card' : 'div.cm-card',
        linked ? { href: '#/today/skill/' + skill.id, 'data-skill': skill.id } : null, [
          picture,
          bi(node.title, 'strong', 'cm-title'),
          node.body ? bi(node.body, 'span', 'cm-body') : null,
          linked ? h('span.cm-practise', null, [
            bi({ vi: 'Luyện ngay', en: 'Practise now' }), KL.ui.icon('next', 18)
          ]) : null
        ]);
    }

    function relation(label, direction) {
      return h('div.cm-link', null, [
        direction ? KL.ui.icon(direction, 22) : null,
        label ? bi(label) : null
      ]);
    }

    // A row of independent branches must never imply a chain when it wraps.
    function branches(items, parallel) {
      return h('div.cm-branches', null, items.map(function (node) {
        return h('div.cm-branch', null, [
          relation(node.via, parallel ? null : 'down'), card(node)
        ]);
      }));
    }

    function sequence(items) {
      return items.map(function (node, index) {
        return [index ? relation(node.via, 'down') : null, card(node)];
      });
    }

    var first = nodes[0], last = nodes[nodes.length - 1];
    var content;
    switch (spec.type) {
      case 'chain':
      case 'cause':
        content = sequence(nodes);
        break;
      case 'cycle':
        content = [sequence(nodes), h('div.cm-return', null, [
          relation(first.via, 'retry'), bi(first.title, 'strong')
        ])];
        break;
      case 'special':
        content = nodes.reduceRight(function (inside, node, index) {
          return h('div.cm-set', null, [card(node), inside ? relation(nodes[index + 1].via, 'down') : null, inside]);
        }, null);
        break;
      case 'converge':
        content = [card(first), branches(nodes.slice(1, -1)),
          relation(last.via, 'down'), card(last)];
        break;
      case 'classify':
      case 'parts':
        content = [card(first), branches(nodes.slice(1))];
        break;
      case 'compare':
        content = branches(nodes, true);
        break;
      default:
        throw new Error('Unknown concept map: ' + spec.type);
    }
    map.appendChild(h('div.cm-flow', null, content));
    return map;
  }

  KL.conceptMap = { render: render };
})(typeof window !== 'undefined' ? window : globalThis);
