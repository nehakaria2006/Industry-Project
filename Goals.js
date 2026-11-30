function round2(n) {
    return Math.round(n * 100) / 100;
  }
  
  function validateGoal({ name, target, saved = 0, targetDate, today }) {
    const errors = [];
    if (!name || !name.trim()) errors.push('Give your goal a name.');
    if (!(target > 0)) errors.push('Target must be more than £0.');
    if (!(saved >= 0)) errors.push('Amount saved cannot be negative.');
    if (!(targetDate instanceof Date) || Number.isNaN(targetDate.getTime())) {
      errors.push('Choose a valid target date.');
    } else if (targetDate <= today) {
      errors.push('Target date must be in the future.');
    }
    return errors;
  }
  
  function monthsUntil(from, to) {
    if (to <= from) return 0;
    let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    if (to.getDate() < from.getDate()) months -= 1;
    return Math.max(1, months);
  }
  
  function monthlyContribution({ target, saved = 0, monthsLeft }) {
    const remaining = Math.max(0, target - saved);
    if (remaining === 0) return 0;
    if (monthsLeft <= 0) return Infinity;
    return round2(remaining / monthsLeft);
  }
  
  function progressPercent({ target, saved }) {
    if (!(target > 0)) return 0;
    return Math.min(100, Math.max(0, round2((saved / target) * 100)));
  }
  
  function roundUpAmount(purchase) {
    const pence = Math.round(purchase * 100) % 100;
    return pence === 0 ? 0 : round2((100 - pence) / 100);
  }
  
  function suggestActions({ target, saved = 0, monthsLeft, monthlyIncome, monthlySpend, subscriptions = [] }) {
    const needed = monthlyContribution({ target, saved, monthsLeft });
    if (needed === 0) return [{ type: 'complete', message: 'Goal reached. Well done!' }];
    if (!Number.isFinite(needed)) {
      return [{ type: 'deadline_passed', message: 'The target date has passed. Consider extending it.' }];
    }
  
    const actions = [{
      type: 'standing_order',
      amount: needed,
      message: `Set up a standing order of £${needed.toFixed(2)} a month, timed for payday.`,
    }];
  
    if (monthlyIncome != null && monthlySpend != null) {
      const surplus = round2(monthlyIncome - monthlySpend);
      if (needed > surplus) {
        const shortfall = round2(needed - surplus);
        actions.push({
          type: 'spending_gap',
          shortfall,
          message: `Your spending leaves £${shortfall.toFixed(2)} a month short. Review your top categories to close the gap.`,
        });
      }
    }
  
    const cancellable = subscriptions.filter((s) => !s.used);
    if (cancellable.length > 0) {
      const saving = round2(cancellable.reduce((sum, s) => sum + s.monthlyCost, 0));
      const names = cancellable.map((s) => s.name).join(', ');
      actions.push({
        type: 'cancel_subscriptions',
        saving,
        items: cancellable.map((s) => s.name),
        message: `Cancelling ${names} would free up £${saving.toFixed(2)} a month.`,
      });
    }
  
    return actions;
  }
  
  const CAROUSEL_CARDS = [
    { id: 'standing_order', title: 'Set up a monthly transfer', body: 'Schedule a standing order for payday so saving happens before you spend.', cta: 'Set up' },
    { id: 'cancel_subscriptions', title: 'Review your subscriptions', body: 'Cancel memberships you no longer use and move that money into your goal.', cta: 'Review' },
    { id: 'round_up', title: 'Round-up savings', body: 'Round each card purchase up to the next pound and move the spare change into this goal.', cta: 'Learn more' },
  ];
  
  function buildCarouselCards() {
    return CAROUSEL_CARDS.map((card) => ({ ...card }));
  }
  
  if (typeof module !== 'undefined') {
    module.exports = {
      buildCarouselCards,
      round2,
      validateGoal,
      monthsUntil,
      monthlyContribution,
      progressPercent,
      roundUpAmount,
      suggestActions,
    };
  }